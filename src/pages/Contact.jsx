import { ContactOptions, mailtoFor } from '../components/ContactSection'
import { Arrow } from '../components/PageShell'
import { findPublicProject } from '../projects/registry'
import { siteConfig } from '../siteConfig'

const email = siteConfig.contactEmail

const include = [
  ['Who needs it', 'The people who will use the software, and the decision or task it should help with.'],
  ['What happens today', 'The tools, spreadsheets or handoffs involved, and where the work slows down.'],
  ['What you’ve tried', 'Earlier attempts, the systems already in place and any constraints we should know about.'],
  ['Timing', 'Any date you’re working towards and who on your side can review the work.'],
]

const questions = [
  ['Can you join a project already underway?', 'Yes. Show us the current build, what’s blocking the team and who can review changes. We can agree on a piece of the work to take on together.'],
  ['How do you work across time zones?', 'We work remotely with companies worldwide. Before we start, we agree on overlap for meetings, where to record decisions and how your team will review changes.'],
  ['Does the project need AI?', 'No. If a direct connection between two tools or a simple rule solves the problem, we can build that. AI can help with less predictable inputs, like messages written by customers.'],
  ['How do you set cost and timing?', 'We discuss the work, the systems involved and the people available to help. We then put the proposed scope, fees and timing in writing for you to review.'],
  ['Who owns the code after delivery?', 'We agree on code ownership, access, documentation and support in writing before work begins.'],
]

// Only a slug that matches a public project is honoured; anything else is ignored.
function requestedProject() {
  if (typeof location === 'undefined' || !location.search) return null
  return findPublicProject(new URLSearchParams(location.search).get('project'))
}

export default function Contact() {
  const project = requestedProject()
  return <main id="main">
    <div className="wrap block split contact-page">
      <div>
        <p className="label">Work with us</p>
        <h1>Discuss a project<span>.</span></h1>
        {project && <p className="contact-context">You’re asking about something like <a className="text-link" href={project.path}>{project.title}</a>. We’ll start from what you need, not the sample.</p>}
        <p>We work remotely with companies worldwide. Tell us what you’re trying to build. A short email is enough, and we’ll reply to arrange a call.</p>
        <a className="link" href={mailtoFor(project)}>{email} <Arrow/></a>
        <h2 className="contact-sub">What to include</h2>
        <dl className="contact-include">{include.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        <p className="form-note">Please leave out passwords, customer records and anything confidential. We can arrange a secure way to share details later.</p>
      </div>
      <ContactOptions project={project}/>
    </div>
    <section className="band" id="faq">
      <div className="block wrap split faq">
        <div><p className="label">FAQ</p><h2>Before we start</h2></div>
        <div>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  </main>
}
