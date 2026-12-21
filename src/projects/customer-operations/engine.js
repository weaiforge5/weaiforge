// Customer Operations: the routing rules, draft templates and review state for
// the order-enquiry example. Pure functions with no React or browser APIs, so
// tests/customer-operations.test.mjs can exercise them directly.
//
// Everything here is sample data. Nothing is sent: an approval is a value in
// the visitor's session, never a message, request or refund.

export const order = {
  id: '#1042',
  crm: 'CRM-1042',
  customer: 'Jamie Chen',
  items: 'Desk accessories',
  due: 'Wednesday, 21 October',
}

const delayedShipment = {
  id: 'SHP-8821',
  carrier: 'Northline Freight',
  status: 'In transit · exception',
  exception: 'Missed linehaul connection',
  lastScan: 'Regional sorting hub · Tue 20 Oct, 18:42',
  estimate: 'Friday, 23 October',
}

export const cases = [
  {
    id: 'delay',
    label: 'Late delivery',
    intent: 'delivery',
    intentLabel: 'Delivery enquiry',
    subject: 'Can you check my delivery?',
    message: 'My order was due Wednesday, but the tracking hasn’t moved. Can you let me know when it will arrive?',
    shipment: delayedShipment,
  },
  {
    id: 'missing',
    label: 'Missing tracking',
    intent: 'delivery',
    intentLabel: 'Delivery enquiry',
    subject: 'Has my order shipped?',
    message: 'My order was due Wednesday. The tracking link does not work. Can you tell me when it will arrive?',
    shipment: { id: 'SHP-8821', carrier: 'Northline Freight', status: 'Label created', exception: null, lastScan: null, estimate: null },
  },
  {
    id: 'refund',
    label: 'Refund request',
    intent: 'refund',
    intentLabel: 'Refund request',
    subject: 'Can you refund my order?',
    message: 'My order is late and I no longer need it. Please cancel it and refund the payment.',
    shipment: delayedShipment,
  },
]

export const findCase = (id) => cases.find((c) => c.id === id) ?? cases[0]

export const routeInfo = {
  delivery_update: {
    label: 'Prepare a delivery update',
    action: 'Reply to the customer',
    approve: 'Approve reply',
  },
  carrier_check: {
    label: 'Ask operations to check the shipment',
    action: 'Internal request to operations',
    approve: 'Approve shipment check',
  },
  refund_review: {
    label: 'Hand off for refund review',
    action: 'Handoff to a refund reviewer',
    approve: 'Approve handoff',
  },
}

// Evaluated top to bottom; the first match decides the route. The order is the
// policy: a refund request is checked before any shipment evidence, so no
// combination of records can turn it into an automatic reply.
export const rules = [
  {
    id: 'refund',
    condition: 'The customer asks for a refund or cancellation',
    test: ({ request }) => request.intent === 'refund',
    route: 'refund_review',
    reason: 'Refund eligibility depends on the refund policy and payment status, and neither is in these records. A person decides. The draft hands the case over and promises nothing.',
  },
  {
    id: 'no-scan',
    condition: 'The shipment has no carrier scan',
    test: ({ shipment }) => !shipment.lastScan,
    route: 'carrier_check',
    reason: 'Without a carrier scan nothing confirms the parcel has left the warehouse, so there is no date to give the customer. Operations checks with the carrier first.',
  },
  {
    id: 'no-estimate',
    condition: 'The shipment has no current delivery estimate',
    test: ({ shipment }) => !shipment.estimate,
    route: 'carrier_check',
    reason: 'The parcel is moving but no record gives a delivery date. Operations asks the carrier for an estimate before anyone replies with a date.',
  },
  {
    id: 'estimate',
    condition: 'The shipment has a current delivery estimate',
    test: ({ shipment }) => Boolean(shipment.estimate),
    route: 'delivery_update',
    reason: 'The shipping record gives a revised date, so the reply can quote it. A person still approves the reply before it would be sent.',
  },
]

// The records the rules see: the case's shipment with any evidence the visitor removed.
export function recordsFor(request, evidence) {
  const shipment = { ...request.shipment }
  if (!evidence.estimate) shipment.estimate = null
  return { request, shipment }
}

export function decide(request, evidence) {
  const input = recordsFor(request, evidence)
  let matched = null
  const trace = rules.map((rule) => {
    if (matched) return { rule, result: 'skipped' }
    const hit = rule.test(input)
    if (hit) matched = rule
    return { rule, result: hit ? 'match' : 'no' }
  })
  return { route: matched.route, rule: matched, trace, shipment: input.shipment }
}

const firstName = (name) => name.split(' ')[0]

export function template(route, request, shipment) {
  if (route === 'delivery_update') {
    return `Hi ${firstName(order.customer)},\n\nYour shipment ${shipment.id} had a delay in transit (${shipment.exception.toLowerCase()}). The latest shipping record estimates delivery on ${shipment.estimate}.\n\nI’m sorry for the delay. We’ll keep this case open until the delivery is confirmed.\n\nNorthline Customer Operations`
  }
  if (route === 'carrier_check') {
    const gap = shipment.lastScan
      ? `${shipment.id} was last scanned at ${shipment.lastScan}, but no record gives a current delivery estimate.`
      : `${shipment.id} shows “${shipment.status}” with no carrier scan and no delivery estimate.`
    return `Shipment check needed — order ${order.id}\n\nThe customer asked: “${request.subject}” ${gap}\n\nPlease confirm dispatch and get a current update from ${shipment.carrier} before we give the customer a delivery date.`
  }
  const eta = shipment.estimate
    ? `The shipment record estimates delivery on ${shipment.estimate}.`
    : 'The shipment record has no current delivery estimate.'
  return `Refund review needed — order ${order.id}\n\n${order.customer} has asked to cancel the order and get a refund after a delivery delay. ${eta}\n\nPlease check cancellation eligibility, payment status and the refund policy before replying. No refund has been promised or issued.`
}

const hasEstimate = (request) => Boolean(request.shipment.estimate)

// What an approval covers. Any change to one of these makes it stale.
export const fingerprint = (state) => JSON.stringify([state.caseId, state.evidence, state.draft])

function fresh(caseId) {
  const request = findCase(caseId)
  const evidence = { estimate: hasEstimate(request) }
  const { route, shipment } = decide(request, evidence)
  return { caseId: request.id, evidence, draft: template(route, request, shipment), edited: false, approval: null, error: '' }
}

let nextId = 1
const entry = (text) => ({ id: nextId++, text })

export function initialState(caseId = 'delay') {
  return { ...fresh(caseId), log: [] }
}

export const isApproved = (state) => state.approval !== null && state.approval === fingerprint(state)

// Clearing is logged only when there was an approval to clear.
function clearing(state, why) {
  return state.approval ? [entry(`Approval cleared: ${why}.`)] : []
}

export function reducer(state, action) {
  switch (action.type) {
    case 'case': {
      if (action.id === state.caseId) return state
      const next = fresh(action.id)
      return { ...next, log: [...state.log, ...clearing(state, 'the case changed'), entry(`Opened the ${findCase(action.id).label.toLowerCase()} case.`)] }
    }
    case 'evidence': {
      const request = findCase(state.caseId)
      if (action.key === 'estimate' && !hasEstimate(request)) return state
      const evidence = { ...state.evidence, [action.key]: action.value }
      const before = decide(request, state.evidence)
      const after = decide(request, evidence)
      const notes = [entry(`${action.value ? 'Restored' : 'Removed'} the delivery estimate.`)]
      if (before.route !== after.route) notes.push(entry(`Route changed: ${routeInfo[before.route].label} → ${routeInfo[after.route].label}.`))
      if (state.edited) notes.push(entry('Your edits were replaced by the template for the current evidence.'))
      return {
        ...state,
        evidence,
        draft: template(after.route, request, after.shipment),
        edited: false,
        approval: null,
        error: '',
        log: [...state.log, ...clearing(state, 'the evidence changed'), ...notes],
      }
    }
    case 'draft': {
      const notes = [...clearing(state, 'the draft changed'), ...(state.edited ? [] : [entry('Edited the draft.')])]
      return { ...state, draft: action.value, edited: true, approval: null, error: '', log: [...state.log, ...notes] }
    }
    case 'approve': {
      if (!state.draft.trim()) return { ...state, approval: null, error: 'The draft is empty. Write the proposed action before approving it.' }
      if (isApproved(state)) return state
      const { route } = decide(findCase(state.caseId), state.evidence)
      return { ...state, approval: fingerprint(state), error: '', log: [...state.log, entry(`Approved: ${routeInfo[route].action.toLowerCase()}. Recorded in this browser only. Nothing was sent.`)] }
    }
    case 'reset':
      return initialState()
    default:
      return state
  }
}
