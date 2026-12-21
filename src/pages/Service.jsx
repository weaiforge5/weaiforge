import ContactSection from '../components/ContactSection'
import { Arrow } from '../components/PageShell'
import ProjectPreview from '../components/ProjectPreview'
import Sketch from '../components/Sketch'
import { findPublicProject } from '../projects/registry'

const engineering = '/forward-deployed-engineering'
const workflows = '/ai-agents'

const engagement = [
  ['software', 'Product engineering', 'A feature your team can release', 'Suppose staff track approvals in a spreadsheet. We could build a review queue inside your app, show what changed and give each request an owner. Your team can try it on familiar cases before rollout.'],
  ['systems', 'Systems integration', 'One view across tools', 'If support staff have to open three tabs to check an order, we can bring the relevant records into their workspace. Together we decide which system to trust and what to show when data is missing or out of date.'],
  ['delivery', 'Working together', 'How we fit into your team', 'We agree on a scope, working hours and access with you. Your team sets priorities and reviews changes. We implement the work, check it with users and plan deployment, documentation and support with the people who will run it.'],
]

const ai = [
  ['decisions', 'Design', 'Where AI can help', 'A model can help interpret a customer’s message. An order lookup can use an exact reference number. We separate those steps so your team can trace a suggested reply back to the right record.'],
  ['review', 'Evaluation', 'When a person needs to decide', 'We work with you to collect representative requests and agree on the right outcome for each. Before release we check for missing evidence, incorrect replies and actions that should have gone to a person.'],
  ['operation', 'Deployment', 'What happens after release', 'Together we define what the system can read or change, how to record approvals and who can stop an action. We plan how your team will monitor errors, review costs and recover if a connected service fails.'],
]

export default function Service({ isAI }) {
  const rows = isAI ? ai : engagement
  const example = findPublicProject('customer-operations')
  return <main id="main">
    <div className="wrap service-intro block">
      <div className="service-lead">
        <a className="back" href="/#services">← All services</a>
        <p className="label">{isAI ? 'AI workflows' : 'Forward-deployed engineering'}</p>
        <h1>{isAI ? 'AI workflows your team can review' : 'Build with engineers who join your team'}<span>.</span></h1>
        <p>{isAI ? 'We build software that helps people handle incoming requests, find the right records and decide what needs a closer look.' : 'We join your team remotely, learn how people use your software and work with you to ship changes in your existing systems.'}</p>
        <div className="actions">
          <a className="button primary" href="/contact">Discuss a project <Arrow/></a>
          <a className="link" href={isAI ? '#demo' : '#software'}>{isAI ? 'See a working example' : 'Explore the work'} <Arrow down/></a>
        </div>
      </div>
      <div className="service-index">
        <p className="mono">On this page</p>
        {rows.map(([id, category]) => <a href={'#' + id} key={id}>{category}<Arrow down/></a>)}
        <a href="#demo">{isAI ? 'Working example' : 'Related work'}<Arrow down/></a>
      </div>
    </div>
    <div className="band">
      {rows.map(([id, category, title, body], i) => <section key={id} id={id} className="wrap service-row split">
        <div><p className="label">{category}</p><h2>{title}</h2></div>
        <div><Sketch index={i}/><p>{body}</p></div>
      </section>)}
    </div>
    {/* #demo keeps older links to the embedded demo working; it now points to the project. */}
    <section id="demo" className="wrap block work-home">
      <div className="section-head">
        <div><p className="label">{isAI ? 'Working example' : 'Related work'}</p>
          <h2>{isAI ? 'Review an order enquiry' : 'Records from two systems, one workspace'}</h2></div>
        <a className="link" href="/work">All work <Arrow/></a>
      </div>
      <ProjectPreview project={example}/>
    </section>
    <div className="wrap related">
      <a className="link" href={isAI ? engineering : workflows}>{isAI ? 'Explore forward-deployed engineering' : 'Explore AI workflows'} <Arrow/></a>
    </div>
    <ContactSection/>
  </main>
}
