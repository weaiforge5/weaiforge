import { Arrow } from './PageShell'

// The structure every project page shares (plan §2): problem and authorship,
// try it, how it works, what it demonstrates, next step. Pages pass the first
// four as children built from <ProjectSection>; the next step comes from the
// registry so the contact link only ever carries a known project slug.

export const projectSections = [
  ['try', 'Try it'],
  ['how', 'How it works'],
  ['demonstrates', 'What it demonstrates'],
  ['next', 'Next step'],
]

export function ProjectSection({ id, label, title, children, band = false }) {
  return <section id={id} className={band ? 'band' : undefined} aria-labelledby={id + '-title'}>
    <div className="wrap block project-section">
      <p className="label">{label}</p>
      <h2 id={id + '-title'}>{title}</h2>
      {children}
    </div>
  </section>
}

export default function ProjectLayout({ project, title, problem, children }) {
  return <main id="main" className="project-page">
    <header className="wrap project-intro">
      <nav aria-label="Breadcrumb" className="crumbs"><a href="/work">Our work</a><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span></nav>
      <p className="byline mono">{project.byline}</p>
      <h1>{title}<span>.</span></h1>
      <p className="project-lede">{project.functioning}</p>
      <div className="project-problem">{problem}</div>
      <nav className="project-index" aria-label="On this page">
        {projectSections.map(([id, label]) => <a key={id} href={'#' + id}>{label}<Arrow down/></a>)}
      </nav>
    </header>
    {children}
    <section id="next" className="band" aria-labelledby="next-title">
      <div className="wrap block split">
        <div>
          <p className="label">Next step</p>
          <h2 id="next-title">Need something like this?</h2>
          <p>We build this kind of software with your team, in your systems, using your records and rules.</p>
        </div>
        <div className="next-links">
          <a className="button primary" href={`/contact?project=${project.slug}`}>Discuss a similar project <Arrow/></a>
          <a className="link" href={project.service.href}>Related service: {project.service.label} <Arrow/></a>
          <a className="link" href="/work">Back to all work <Arrow/></a>
        </div>
      </div>
    </section>
  </main>
}
