import { Arrow } from '../components/PageShell'

export default function InsightApproval() {
  return <main id="main" className="wrap block article">
    <nav aria-label="Breadcrumb" className="crumbs"><a href="/insights">Insights</a><span aria-hidden="true">/</span><span aria-current="page">Engineering note</span></nav>
    <p className="mono article-meta">20 December 2026 · WeAIForge · Illustrated by <a className="text-link" href="/work/customer-operations">Customer Operations</a></p>
    <h1>Why an edit should clear an approval<span>.</span></h1>
    <p className="article-lede">When a person approves an action, they approve one specific thing: this draft, for this case, based on these records. If any of those change afterwards, the approval no longer describes what will happen.</p>

    <h2>The failure we wanted to rule out</h2>
    <p>Many review tools treat approval as a flag on a ticket. Someone reviews the draft and ticks “approved”, and the ticket is ready to go. Then a colleague fixes a typo, or a new shipment scan arrives and the estimated date changes, or someone pastes in a paragraph meant for a different customer. The flag is still set, but the text now being sent is text nobody approved.</p>
    <p>No single step looks wrong. The reviewer did their job, and so did the person who edited. The gap is in the data model: the approval was stored separately from what it approved.</p>

    <h2>Approve a fingerprint, not a ticket</h2>
    <p>In the <a className="text-link" href="/work/customer-operations">Customer Operations</a> build, an approval is stored as a fingerprint of three things: which case is open, which evidence is present and the exact text of the draft. The interface counts an action as approved only while the current fingerprint matches the stored one.</p>
    <pre><code>{`const fingerprint = (state) =>
  JSON.stringify([state.caseId, state.evidence, state.draft])

const isApproved = (state) =>
  state.approval !== null && state.approval === fingerprint(state)`}</code></pre>
    <p>Each action that changes one of those inputs also sets the approval back to empty and writes the reason to the session log, for example <q>Approval cleared: the draft changed.</q> The fingerprint check is a second line of defence. Even if a future change forgot to clear the approval, a changed draft would no longer match it.</p>

    <h2>Why reverting an edit doesn’t restore the approval</h2>
    <p>If you change one character and change it back, the draft is identical to the one that was approved. We still require a fresh approval. A reviewer who sees “approved” should be able to assume that no one has touched the text since they last read it. An edit, even one that was undone, means someone did. The cost is one extra click for the reviewer, which seemed a fair trade for an approval that means what it says.</p>

    <h2>Evidence counts as input too</h2>
    <p>The less obvious case is a change to the records rather than the text. In the late delivery, the draft quotes the carrier’s estimated date. Clear <em>Include the delivery estimate</em> and two things happen. The routing rules choose a different action, an internal shipment check instead of a customer reply, and the draft is rebuilt from the matching template. An approval of the old reply would now apply to a message that quotes a date the records no longer support.</p>
    <p>Rebuilding the draft discards any edits the reviewer made. That is a real cost, and in a production tool we might keep the edits and mark the changed fields instead. For this example we preferred a draft that never cites missing evidence, and the session log says when edits are replaced.</p>

    <h2>Where this rule stops</h2>
    <p>A fingerprint shows that nothing changed since approval. It doesn’t show that the approval was right. In the example, a refund request always goes to a person, and the only action available is a handoff that promises nothing. That decision comes from the order of the routing rules, not from the approval mechanism. A production version would also need sign-in, roles that limit who can approve which action, and a permanent audit trail instead of a log held in the browser tab.</p>

    <h2>Try it</h2>
    <p>Open the <a className="text-link" href="/work/customer-operations#try">Customer Operations workspace</a> and approve the late-delivery reply. Then edit one word, clear the estimate or switch cases, and watch the approval clear and the session log record why.</p>
    <div className="actions">
      <a className="button primary" href="/work/customer-operations#try">Try Customer Operations <Arrow/></a>
      <a className="link" href="/contact?project=customer-operations">Discuss a similar project <Arrow/></a>
    </div>
  </main>
}
