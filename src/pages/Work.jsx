import ContactSection from '../components/ContactSection'
import ProjectPreview from '../components/ProjectPreview'
import { publicProjects } from '../projects/registry'

export default function Work() {
  const [lead, ...rest] = publicProjects
  return <main id="main">
    <div className="wrap block page-intro">
      <p className="label">Our work</p>
      <h1>Software you can try<span>.</span></h1>
      <p>Independent projects built by WeAIForge with sample data. Each one runs in your browser and explains how it was built, what is simulated and what a production version would need.</p>
    </div>
    <section className="wrap work-index" aria-label="Projects">
      <ProjectPreview project={lead} headingLevel={2} eager/>
      {rest.map((p) => <ProjectPreview key={p.slug} project={p} headingLevel={2}/>)}
    </section>
    <p className="wrap work-more">We add a project here once it works end to end and its implementation is ready for review.</p>
    <ContactSection/>
  </main>
}
