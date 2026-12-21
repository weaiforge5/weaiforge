import Assembly from '../components/Assembly'
import ContactSection from '../components/ContactSection'
import { Arrow } from '../components/PageShell'
import ProjectPreview from '../components/ProjectPreview'
import Sketch from '../components/Sketch'
import { publicProjects } from '../projects/registry'

const engineering = '/forward-deployed-engineering'
const workflows = '/ai-agents'

function Location() {
  return <div className="location mono">
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="4" ry="8.5"/><path d="M1.5 10h17"/>
    </svg>
    Remote <span>/</span> Worldwide
  </div>
}

export const services = [
  ['Product engineering', 'Build a feature in your existing app or give your team an internal tool for work they still manage in spreadsheets.', engineering + '#software'],
  ['Systems integration', 'Connect the tools your team uses so people can see the same order, account or shipment details in one place.', engineering + '#systems'],
  ['AI workflows', 'Help people sort requests, check records and review a draft before it goes out.', workflows],
]

function Services() {
  return <section className="block wrap" id="services">
    <p className="label" id="start">Services</p>
    <h2>What we build with you</h2>
    <div className="services">
      {services.map(([title, body, url], i) => <a key={url} href={url}>
        <Sketch index={i}/><Arrow/>
        <h3>{title}</h3><p>{body}</p>
      </a>)}
    </div>
  </section>
}

const process = [
  ['Walk through a real task', 'Show us where work slows down. We follow one example through the tools and people involved, then agree on the first change worth shipping.'],
  ['Build in your environment', 'We work in your codebase and join your review process. The people who will use the software try it as we build and tell us where it falls short.'],
  ['Release and hand over', 'We plan the rollout with your team, check how the change works in use and document how to run it. Together we agree who handles fixes and future changes.'],
]

function Approach() {
  return <section className="band" id="approach">
    <div className="wrap block split">
      <div><p className="label">How we work</p>
        <h2>How we join your team</h2>
        <p>We work remotely with companies worldwide. Forward-deployed means our engineers work directly with your users and developers, from the first walkthrough through release.</p>
        <a className="link" href={engineering}>See how engagements work <Arrow/></a>
      </div>
      <ol>{process.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
    </div>
  </section>
}

export default function Home() {
  const [featured] = publicProjects
  return <main id="main">
    <section className="wrap hero">
      <div>
        <Location/>
        <h1>Forward-deployed<br/>engineers<span>.</span></h1>
        <p>We join your team to build and ship software, from internal tools to customer-facing features. We’re also developing <a href="#products">products of our own</a>.</p>
        <div className="actions">
          <a className="button primary" href="/work">Explore our work <Arrow/></a>
          <a className="link" href="/contact">Discuss a project <Arrow/></a>
        </div>
      </div>
      <Assembly/>
    </section>
    <section className="wrap block work-home" id="work">
      <div className="section-head">
        <div><p className="label">Our work</p><h2>Software you can try</h2></div>
        <a className="link" href="/work">All work <Arrow/></a>
      </div>
      <ProjectPreview project={featured}/>
    </section>
    <Services/>
    <Approach/>
    <section className="wrap block products" id="products">
      <div><p className="label">Our products</p><h2>In development</h2></div>
      <p>Alongside our work with companies, we’re building our own software products. We’ll share details here when they’re ready to show.</p>
    </section>
    <ContactSection/>
  </main>
}
