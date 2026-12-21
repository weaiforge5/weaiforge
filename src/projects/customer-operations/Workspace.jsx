import { useReducer } from 'react'
import { cases, decide, findCase, initialState, isApproved, order, reducer, routeInfo } from './engine'

function Sim({ children = 'Simulated' }) {
  return <span className="co-sim">{children}</span>
}

function Field({ term, children, missing }) {
  return <div className={missing ? 'is-missing' : undefined}><dt>{term}</dt><dd>{children}</dd></div>
}

export default function Workspace() {
  const [state, dispatch] = useReducer(reducer, undefined, () => initialState())
  const request = findCase(state.caseId)
  const { route, rule, trace, shipment } = decide(request, state.evidence)
  const info = routeInfo[route]
  const approved = isApproved(state)
  const blank = !state.draft.trim()
  const canToggle = Boolean(request.shipment.estimate)
  const ruleNumber = trace.findIndex((t) => t.result === 'match') + 1

  return <div className="co-workspace" data-route={route}>
    <div className="co-toolbar">
      <fieldset className="co-cases">
        <legend>Case</legend>
        {cases.map((c) => <label key={c.id}>
          <input type="radio" name="co-case" value={c.id} checked={state.caseId === c.id} onChange={() => dispatch({ type: 'case', id: c.id })}/>
          <span>{c.label}</span>
        </label>)}
      </fieldset>
      <button type="button" className="co-reset" onClick={() => dispatch({ type: 'reset' })}>Reset sample <span aria-hidden="true">↺</span></button>
    </div>

    <div className="co-columns">
      <section className="co-col" aria-labelledby="co-request-title">
        <p className="co-kicker">Customer request <Sim>Sample customer</Sim></p>
        <h3 id="co-request-title">{request.subject}</h3>
        <p className="co-from">{order.customer} · Order {order.id}</p>
        <blockquote>{request.message}</blockquote>
        <dl className="co-fields">
          <Field term="Request type">{request.intentLabel} <Sim>Set in sample</Sim></Field>
        </dl>
      </section>

      <section className="co-col" aria-labelledby="co-records-title">
        <p className="co-kicker" id="co-records-title">Records <Sim>Sample data</Sim></p>
        <h4>Order {order.crm}</h4>
        <dl className="co-fields">
          <Field term="Items">{order.items}</Field>
          <Field term="Due">{order.due}</Field>
        </dl>
        <h4>Shipment {shipment.id}</h4>
        <dl className="co-fields">
          <Field term="Status">{shipment.status}</Field>
          <Field term="Exception" missing={!shipment.exception}>{shipment.exception ?? 'None recorded'}</Field>
          <Field term="Last carrier scan" missing={!shipment.lastScan}>{shipment.lastScan ?? 'None'}</Field>
          <Field term="Delivery estimate" missing={!shipment.estimate}>{shipment.estimate ?? (canToggle ? 'Removed' : 'None')}</Field>
        </dl>
        <label className={'co-toggle' + (canToggle ? '' : ' is-disabled')}>
          <input type="checkbox" disabled={!canToggle} checked={state.evidence.estimate}
            onChange={(e) => dispatch({ type: 'evidence', key: 'estimate', value: e.target.checked })}/>
          <span>Include the delivery estimate</span>
        </label>
        <p className="co-hint">{canToggle ? 'Removes or restores the estimate in this sample record.' : 'This shipment record has no estimate to restore.'}</p>
      </section>

      <section className="co-col co-action" aria-labelledby="co-route-title">
        <p className="co-kicker">Proposed action</p>
        <div aria-live="polite">
          <h3 id="co-route-title">{info.label}</h3>
          <p className="co-rule"><strong>Rule {ruleNumber}:</strong> {rule.condition}.</p>
        </div>
        <div className={'co-why' + (route === 'refund_review' ? ' is-review' : '')}>
          <strong>{route === 'refund_review' ? 'Why a person must decide' : 'Why this route'}</strong>
          <p>{rule.reason}</p>
        </div>
        <label className="co-draft">
          <span>{info.action} <Sim>Template filled from records</Sim></span>
          <textarea rows="11" value={state.draft} aria-invalid={blank} aria-describedby="co-review-status"
            onChange={(e) => dispatch({ type: 'draft', value: e.target.value })}/>
        </label>
        {state.error && <p className="co-error" role="alert">{state.error}</p>}
        <div className="co-approve">
          <p id="co-review-status" className={'co-status' + (approved ? ' is-approved' : '')} role="status">
            {approved ? 'Approved in this sample. Nothing was sent.' : blank ? 'Write a proposed action before it can be approved.' : 'Waiting for your review.'}
          </p>
          <button type="button" className="button primary" disabled={approved} onClick={() => dispatch({ type: 'approve' })}>
            {approved ? 'Approved' : info.approve}
          </button>
          <p className="co-hint"><Sim/> Approval is kept in this browser tab. No message, request or refund is sent.</p>
        </div>
      </section>
    </div>

    <div className="co-lower">
      <section aria-labelledby="co-rules-title">
        <h4 id="co-rules-title">Routing rules <span>evaluated in order, first match wins</span></h4>
        <table className="co-rules">
          <thead><tr><th scope="col">#</th><th scope="col">Condition</th><th scope="col">Result</th><th scope="col">Route</th></tr></thead>
          <tbody>
            {trace.map(({ rule: r, result }, i) => <tr key={r.id} className={'is-' + result}>
              <td>{i + 1}</td>
              <td>{r.condition}</td>
              <td>{result === 'match' ? 'Matches' : result === 'no' ? 'Does not match' : 'Not reached'}</td>
              <td>{routeInfo[r.route].label}</td>
            </tr>)}
          </tbody>
        </table>
      </section>
      <section aria-labelledby="co-log-title">
        <h4 id="co-log-title">Session log <span>this tab only</span></h4>
        {state.log.length
          ? <ol className="co-log" aria-live="polite">{state.log.map((e) => <li key={e.id}>{e.text}</li>)}</ol>
          : <p className="co-hint">Changes you make appear here. Reloading the page clears them.</p>}
      </section>
    </div>
  </div>
}

