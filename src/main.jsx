import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/tokens.css'
import './styles/forge.css'
import './styles/work.css'
import App from './App.jsx'
import { pages } from './pages/index.js'
import { matchRoute } from './routes.js'

// Published links to sections that have moved. Checked on the first visit and
// on same-page hash navigation.
const moved = {
  '/': { '#demo': '/work/customer-operations', '#faq': '/contact#faq' },
}

function followMovedAnchor() {
  const target = moved[location.pathname]?.[location.hash]
  if (target) location.replace(target)
  return Boolean(target)
}

if (!followMovedAnchor()) {
  window.addEventListener('hashchange', followMovedAnchor)
  const route = matchRoute(location.pathname)
  if (route) document.title = route.title
  const entry = pages[route?.page ?? 'notFound']
  entry.load().then(({ default: Page }) => {
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App route={route} Page={Page}/>
      </React.StrictMode>,
    )
    // The prerendered markup is replaced on mount; keep an anchor in view.
    if (location.hash) requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView())
  })
}
