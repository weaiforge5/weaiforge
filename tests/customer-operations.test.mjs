// Acceptance criteria for the Customer Operations project
// (docs/portfolio-implementation-plan.md §3A).
//   node --test tests/
import test from 'node:test'
import assert from 'node:assert/strict'
import { cases, decide, initialState, isApproved, reducer } from '../src/projects/customer-operations/engine.js'

const run = (state, ...actions) => actions.reduce(reducer, state)
const routeOf = (state) => decide(cases.find((c) => c.id === state.caseId), state.evidence).route

test('changing the evidence changes the recommendation', () => {
  const start = initialState('delay')
  assert.equal(routeOf(start), 'delivery_update')
  const removed = run(start, { type: 'evidence', key: 'estimate', value: false })
  assert.equal(routeOf(removed), 'carrier_check')
  assert.notEqual(removed.draft, start.draft)
  const restored = run(removed, { type: 'evidence', key: 'estimate', value: true })
  assert.equal(routeOf(restored), 'delivery_update')
  assert.equal(restored.draft, start.draft)
})

test('missing tracking routes to a shipment check', () => {
  assert.equal(routeOf(initialState('missing')), 'carrier_check')
})

test('a refund request always requires review, whatever the evidence', () => {
  for (const estimate of [true, false]) {
    const state = run(initialState('refund'), { type: 'evidence', key: 'estimate', value: estimate })
    assert.equal(routeOf(state), 'refund_review')
  }
  // The refund rule is evaluated first, so shipment evidence is never consulted.
  const { trace } = decide(cases.find((c) => c.id === 'refund'), { estimate: true })
  assert.deepEqual(trace.map((t) => t.result), ['match', 'skipped', 'skipped', 'skipped'])
})

test('a blank draft cannot be approved', () => {
  for (const blank of ['', '   \n\t']) {
    const state = run(initialState(), { type: 'draft', value: blank }, { type: 'approve' })
    assert.equal(isApproved(state), false)
    assert.match(state.error, /empty/)
  }
})

test('changes to the case, evidence or draft clear a prior approval', () => {
  const approved = run(initialState(), { type: 'approve' })
  assert.equal(isApproved(approved), true)
  for (const change of [
    { type: 'case', id: 'missing' },
    { type: 'evidence', key: 'estimate', value: false },
    { type: 'draft', value: approved.draft + ' ' },
  ]) {
    const next = reducer(approved, change)
    assert.equal(isApproved(next), false, change.type)
    assert.match(next.log.at(-1).text + next.log.map((e) => e.text).join(' '), /Approval cleared/)
  }
})

test('an approval does not survive a draft edited back to its original text', () => {
  const approved = run(initialState(), { type: 'approve' })
  const roundTrip = run(approved, { type: 'draft', value: 'x' }, { type: 'draft', value: approved.draft })
  assert.equal(isApproved(roundTrip), false)
})

test('reset restores the original sample', () => {
  const messy = run(initialState(), { type: 'case', id: 'refund' }, { type: 'draft', value: 'edited' }, { type: 'approve' })
  const reset = reducer(messy, { type: 'reset' })
  const fresh = initialState()
  assert.deepEqual({ ...reset, log: [] }, { ...fresh, log: [] })
  assert.equal(reset.log.length, 0)
})

test('no draft promises a refund', () => {
  for (const estimate of [true, false]) {
    const { draft } = run(initialState('refund'), { type: 'evidence', key: 'estimate', value: estimate })
    assert.match(draft, /No refund has been promised or issued/)
  }
})
