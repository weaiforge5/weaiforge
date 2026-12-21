import ProjectLayout, { ProjectSection } from '../components/ProjectLayout'
import { Arrow } from '../components/PageShell'
import { findPublicProject } from '../projects/registry'
import Workspace from '../projects/customer-operations/Workspace'
import '../projects/customer-operations/customer-operations.css'

const flow = [
  ['Request arrives', 'The customer’s message and its request type.', 'In this sample the type comes with the case. In production a classifier would assign it, and that step would need its own evaluation.'],
  ['Look up records', 'Match the order number to the order and its shipment.', 'An exact lookup by reference. No model is involved.'],
  ['Evaluate the rules', 'Check four conditions in order. The first match sets the route.', 'The refund check comes first, so shipment records can’t turn a refund into an automatic reply.'],
  ['Fill a template', 'Write the draft from record fields only.', 'If the evidence changes, the draft is rebuilt so it never quotes a record that no longer applies.'],
  ['A person reviews', 'Edit the draft, then approve it.', 'The approval stores a fingerprint of the case, evidence and draft. Any later change clears it.'],
  ['Stop', 'Nothing leaves the browser.', 'A deployment would send through the helpdesk and keep a permanent audit record.'],
]

const deployed = [
  'Switching cases changes the request, records, route and draft together.',
  'Removing the delivery estimate from the late delivery changes the route from a customer reply to an internal shipment check.',
  'The refund request goes to a person whatever the shipment records say. Its draft promises nothing.',
  'An empty draft can’t be approved.',
  'Changing the case, evidence or draft clears an approval, and the session log records why.',
  'Reset restores the original sample.',
]

const production = [
  'Classifying free-text messages, with a set of example requests and agreed outcomes to measure it against.',
  'Connections to the order system, the carrier and the helpdesk, plus a decision about which one to trust when they disagree.',
  'Sign-in, and roles that set who can approve which kind of action.',
  'A permanent audit log in place of this session log.',
  'Your own refund policy and escalation rules in place of the sample ones.',
]

export default function CustomerOperations() {
  const project = findPublicProject('customer-operations')
  return <ProjectLayout project={project} title="Should we reply, investigate or escalate?" problem={<>
    <p>A support agent at an online retailer gets “where is my order?” messages all day. For each one they need to decide whether to reply with a date, ask operations to chase the carrier or hand the case to someone who can approve a refund. The answer depends on what the order and shipment records actually contain.</p>
    <p>WeAIForge built a workspace that shows the request, the records and the proposed action side by side. Routing rules derive the action from the request type and the evidence. A person edits and approves every draft.</p>
  </>}>
    <ProjectSection id="try" label="Try it" title="Review an order enquiry" band>
      <p className="project-hint"><strong>Try this:</strong> in the late delivery, clear <em>Include the delivery estimate</em> and watch the route change. Then open the refund request. It goes to review whatever the records say.</p>
      <Workspace/>
      <p className="project-note">All names, orders and shipments are fictional. The rules and templates run in your browser. Nothing is sent or stored.</p>
    </ProjectSection>

    <ProjectSection id="how" label="How it works" title="From request to reviewed action">
      <ol className="flow" aria-label="Data flow, in order">
        {flow.map(([title, what, note]) => <li key={title}><h3>{title}</h3><p>{what}</p><p className="flow-note">{note}</p></li>)}
      </ol>
      <div className="prose-columns">
        <div>
          <h3>Implementation</h3>
          <p>The routing rules, templates and review state live in one plain JavaScript module with no interface code. A reducer applies each visitor action: choosing a case, changing evidence, editing, approving or resetting. The interface is React and draws each frame from that state. The acceptance criteria are written as automated tests against the module.</p>
          <h3>Why rules, not a model</h3>
          <p>The decision depends on whether a record contains a field, such as a carrier scan or a delivery estimate. A rule can check that exactly and explain the result, and the rule table shows every condition it tested. A model earns its place earlier, in reading the customer’s message, which is why that step is marked as set by the sample.</p>
        </div>
        <div>
          <h3>Trade-offs</h3>
          <p>Template drafts are predictable but rigid, and they don’t adapt their tone to the customer. When the evidence changes, the draft is rebuilt and any edits are lost. We chose that so a draft can’t quote an estimate that has been removed, and the session log tells the visitor when it happens.</p>
          <h3>Failure handling</h3>
          <p>A missing scan or estimate leads to a shipment check, never a guessed date. Between them, the last two rules cover every shipment, so no request goes unrouted. An empty draft can’t be approved. A refund is never issued or promised: the only action available is a handoff.</p>
        </div>
      </div>
      <p><a className="link" href="/insights/edits-clear-approval">Read the engineering note: why an edit should clear an approval <Arrow/></a></p>
    </ProjectSection>

    <ProjectSection id="demonstrates" label="What it demonstrates" title="What works here, and what production adds" band>
      <div className="prose-columns">
        <div>
          <h3>Working in this example</h3>
          <ul className="checks">{deployed.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
        <div>
          <h3>Production work, not built here</h3>
          <ul className="todo">{production.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </div>
    </ProjectSection>
  </ProjectLayout>
}
