// Build-time only (scripts/prerender.mjs): renders each route to HTML and
// exposes the route list so head metadata and the sitemap come from one place.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import CustomerOperations from './pages/CustomerOperations.jsx'
import Service from './pages/Service.jsx'
import Insights from './pages/Insights.jsx'
import InsightApproval from './pages/InsightApproval.jsx'
import Contact from './pages/Contact.jsx'
import Legal from './pages/Legal.jsx'

export { routes, fileFor, headFor, sitemap } from './routes.js'
export { pages } from './pages/index.js'

const components = { home: Home, work: Work, customerOperations: CustomerOperations, service: Service, insights: Insights, insightApproval: InsightApproval, contact: Contact, legal: Legal }

export function render(route) {
  const Page = components[route.page]
  if (!Page) throw new Error(`no component for page "${route.page}"`)
  return renderToString(<App route={route} Page={Page}/>)
}
