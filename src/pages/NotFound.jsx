import { Arrow } from '../components/PageShell'

export default function NotFound() {
  return <main id="main" className="wrap block page-intro">
    <p className="label">Not found</p>
    <h1>This page doesn’t exist<span>.</span></h1>
    <p>The link may be out of date. Try our work or the homepage instead.</p>
    <div className="actions">
      <a className="button primary" href="/work">Our work <Arrow/></a>
      <a className="link" href="/">Homepage <Arrow/></a>
    </div>
  </main>
}
