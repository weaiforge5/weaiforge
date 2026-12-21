// One list of public pages. It drives client routing, prerendering, <head>
// metadata, canonical URLs and the sitemap, so a page exists everywhere or
// nowhere. Add a route here only once its page has useful content.
//
// `file` is where scripts/prerender.mjs writes the page. The CloudFront
// viewer-request function serves /x from /x.html, so /work/customer-operations
// is written to work/customer-operations.html.

export const origin = 'https://weaiforge.com'

const org = { '@id': `${origin}/#org` }

const crumbs = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['WeAIForge', '/'], ...items].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: origin + path,
  })),
})

const homeDescription = 'We work remotely with teams worldwide to build software, connect systems and ship AI workflows. We’re also developing products of our own.'

export const routes = [
  {
    path: '/',
    page: 'home',
    title: 'WeAIForge — Forward-deployed engineers',
    description: homeDescription,
    lastmod: '2026-12-20',
    priority: '1.0',
    schema: () => [
      {
        '@type': 'Organization',
        ...org,
        name: 'WeAIForge',
        alternateName: ['weaiforge', 'We AI Forge', 'WeAI Forge', 'weaiforge.com'],
        url: `${origin}/`,
        logo: `${origin}/favicon.png`,
        email: 'info@weaiforge.com',
        sameAs: ['https://www.linkedin.com/in/weaiforge/', 'https://www.instagram.com/weaiforge/'],
        description: homeDescription,
      },
      { '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`, name: 'WeAIForge', alternateName: ['weaiforge', 'We AI Forge', 'WeAI Forge', 'weaiforge.com'], publisher: org },
      {
        '@type': 'ProfessionalService',
        '@id': `${origin}/#service`,
        name: 'WeAIForge',
        parentOrganization: org,
        url: `${origin}/`,
        serviceType: ['Forward-deployed engineering', 'Product engineering', 'Systems integration', 'AI workflows'],
      },
    ],
  },
  {
    path: '/work',
    page: 'work',
    title: 'Our work — Independent projects by WeAIForge',
    description: 'Working software built by WeAIForge with sample data. Open a project, try it in your browser and read how it was engineered.',
    lastmod: '2026-12-20',
    priority: '0.9',
    schema: (r) => [{ '@type': 'CollectionPage', name: r.title, url: origin + r.path, publisher: org }, crumbs(['Our work', r.path])],
  },
  {
    path: '/work/customer-operations',
    page: 'customerOperations',
    title: 'Customer Operations: order enquiry review — WeAIForge',
    description: 'An order enquiry moves through record checks, a drafted response and human approval. Change the evidence and watch the recommendation change.',
    lastmod: '2026-12-20',
    priority: '0.9',
    schema: (r) => [
      {
        '@type': 'CreativeWork',
        name: 'Customer Operations',
        description: r.description,
        url: origin + r.path,
        author: org,
        isAccessibleForFree: true,
      },
      crumbs(['Our work', '/work'], ['Customer Operations', r.path]),
    ],
  },
  {
    path: '/forward-deployed-engineering',
    page: 'service',
    props: { isAI: false },
    title: 'Forward-deployed engineering for product teams — WeAIForge',
    description: 'Work with engineers who join your team, learn how people use your software and ship features, internal tools and integrations.',
    lastmod: '2026-12-20',
    priority: '0.8',
    schema: (r) => [
      { '@type': 'Service', '@id': `${origin}${r.path}#service`, name: 'Forward-deployed engineering', description: r.description, url: origin + r.path, provider: org },
      crumbs(['Forward-deployed engineering', r.path]),
    ],
  },
  {
    path: '/ai-agents',
    page: 'service',
    props: { isAI: true },
    title: 'AI workflow engineering and agents — WeAIForge',
    description: 'Explore AI workflows with record checks, human review and clear action limits. Try a fictional order enquiry to see how review works.',
    lastmod: '2026-12-20',
    priority: '0.8',
    schema: (r) => [
      { '@type': 'Service', '@id': `${origin}${r.path}#service`, name: 'AI workflow engineering and agents', description: r.description, url: origin + r.path, provider: org },
      crumbs(['AI workflow engineering and agents', r.path]),
    ],
  },
  {
    path: '/insights',
    page: 'insights',
    title: 'Insights — Engineering notes from WeAIForge',
    description: 'Engineering notes drawn from software we have built, each linked to a working example you can try in your browser.',
    lastmod: '2026-12-20',
    priority: '0.7',
    schema: (r) => [{ '@type': 'Blog', name: r.title, url: origin + r.path, publisher: org }, crumbs(['Insights', r.path])],
  },
  {
    path: '/insights/edits-clear-approval',
    page: 'insightApproval',
    title: 'Why an edit should clear an approval — WeAIForge',
    description: 'An approval belongs to the exact case, evidence and draft a person reviewed. How the Customer Operations build enforces that, and what it costs.',
    lastmod: '2026-12-20',
    published: '2026-12-20',
    priority: '0.7',
    schema: (r) => [
      {
        '@type': 'TechArticle',
        headline: 'Why an edit should clear an approval',
        description: r.description,
        url: origin + r.path,
        datePublished: r.published,
        author: org,
        publisher: org,
      },
      crumbs(['Insights', '/insights'], ['Why an edit should clear an approval', r.path]),
    ],
  },
  {
    path: '/contact',
    page: 'contact',
    title: 'Discuss a project — WeAIForge',
    description: 'Tell us what you’re trying to build. We work remotely with companies worldwide. Email us or book a discovery call.',
    lastmod: '2026-12-20',
    priority: '0.8',
    schema: (r) => [{ '@type': 'ContactPage', name: r.title, url: origin + r.path, about: org }, crumbs(['Contact', r.path])],
  },
  {
    path: '/privacy',
    page: 'legal',
    props: { page: 'privacy' },
    legal: true,
    title: 'Privacy Policy — WeAIForge',
    description: 'How WeAIForge handles personal information collected through weaiforge.com.',
    lastmod: '2026-10-21',
    priority: '0.3',
  },
  {
    path: '/terms',
    page: 'legal',
    props: { page: 'terms' },
    legal: true,
    title: 'Terms of Service — WeAIForge',
    description: 'Terms governing use of the WeAIForge website, weaiforge.com. Client work is covered by a separate written agreement.',
    lastmod: '2026-10-21',
    priority: '0.3',
  },
]

export const fileFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

export function matchRoute(pathname) {
  const clean = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  return routes.find((r) => r.path === clean) ?? null
}

const escape = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// The route-specific part of <head>. index.html holds the home page's copy
// between <!-- route-head --> markers; prerender swaps in this output.
export function headFor(route) {
  const url = origin + route.path
  const title = escape(route.title)
  const description = escape(route.description)
  const lines = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
  ]
  if (!route.legal) lines.push('<meta name="author" content="WeAIForge" />')
  lines.push(
    `<meta name="robots" content="${route.legal ? 'index, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />`,
    `<link rel="canonical" href="${url}" />`,
  )
  // Every page, legal ones included, gets link-preview tags.
  lines.push(
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="WeAIForge" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${origin}/og-image.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="WeAIForge — forward-deployed engineers" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${origin}/og-image.png" />`,
  )
  if (route.schema) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': route.schema(route) }, null, 2)
    lines.push(`<script type="application/ld+json">\n${json.replace(/</g, '\\u003c')}\n</script>`)
  }
  return lines.map((line) => '    ' + line).join('\n')
}

export function sitemap() {
  const entries = routes.map((r) => `  <url>\n    <loc>${origin}${r.path}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`
}
