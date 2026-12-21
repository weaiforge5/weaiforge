// Page modules by route `page` key (src/routes.js). The client loads only the
// module for the current URL, so project code and sample data stay off other
// pages. `source` lets scripts/prerender.mjs find each page's CSS in the Vite
// manifest and link it in the prerendered HTML.
export const pages = {
  home: { source: 'src/pages/Home.jsx', load: () => import('./Home.jsx') },
  work: { source: 'src/pages/Work.jsx', load: () => import('./Work.jsx') },
  customerOperations: { source: 'src/pages/CustomerOperations.jsx', load: () => import('./CustomerOperations.jsx') },
  service: { source: 'src/pages/Service.jsx', load: () => import('./Service.jsx') },
  insights: { source: 'src/pages/Insights.jsx', load: () => import('./Insights.jsx') },
  insightApproval: { source: 'src/pages/InsightApproval.jsx', load: () => import('./InsightApproval.jsx') },
  contact: { source: 'src/pages/Contact.jsx', load: () => import('./Contact.jsx') },
  legal: { source: 'src/pages/Legal.jsx', load: () => import('./Legal.jsx') },
  notFound: { source: 'src/pages/NotFound.jsx', load: () => import('./NotFound.jsx') },
}
