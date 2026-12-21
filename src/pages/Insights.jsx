import { Arrow } from '../components/PageShell'

export const articles = [
  {
    path: '/insights/edits-clear-approval',
    title: 'Why an edit should clear an approval',
    summary: 'An approval belongs to the exact case, evidence and draft a person reviewed. How the Customer Operations build enforces that, and what it costs.',
    project: { title: 'Customer Operations', path: '/work/customer-operations' },
    date: '20 December 2026',
  },
]

export default function Insights() {
  return <main id="main">
    <div className="wrap block page-intro">
      <p className="label">Insights</p>
      <h1>Engineering notes<span>.</span></h1>
      <p>What we learned building our projects. Each note links to working software you can try.</p>
    </div>
    <section className="wrap insights-list" aria-label="Articles">
      {articles.map((a) => <article key={a.path}>
        <p className="mono">{a.date} · Illustrated by {a.project.title}</p>
        <h2><a href={a.path}>{a.title}</a></h2>
        <p>{a.summary}</p>
        <div className="actions">
          <a className="link" href={a.path}>Read the note <Arrow/></a>
          <a className="link" href={a.project.path}>Try {a.project.title} <Arrow/></a>
        </div>
      </article>)}
    </section>
  </main>
}
