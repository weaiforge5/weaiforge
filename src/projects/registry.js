// Portfolio registry. The homepage, the work index and contact all read from
// here. Only `visibility: 'public'` projects are listed or linked; a project
// also needs a route in src/routes.js before it gets a URL or a sitemap entry.
//
// A project is public once it works end to end, its implementation can be
// reviewed and it passes the acceptance criteria in
// docs/portfolio-implementation-plan.md.

export const projects = [
  {
    slug: 'customer-operations',
    path: '/work/customer-operations',
    title: 'Customer Operations',
    byline: 'Independent project by WeAIForge · Sample data',
    summary: 'An order enquiry moves through record checks, a drafted response and human approval.',
    functioning: 'Routing rules run in your browser against sample order and shipment records. Change the evidence and the recommendation changes with it.',
    behaviors: [
      'Three cases: a late delivery, missing tracking and a refund request',
      'A route derived from the request type and the records available',
      'Editable drafts that need explicit approval',
      'Any change to the case, evidence or draft clears the approval',
    ],
    preview: 'customer-operations',
    previewAlt: 'The Customer Operations workspace. A customer asks about a late order. The shipment record shows a missed connection and a revised estimate. A drafted delivery update waits for approval.',
    service: { label: 'AI workflows', href: '/ai-agents' },
    visibility: 'public',
  },
  {
    slug: 'document-intelligence',
    title: 'Document Intelligence',
    summary: 'An invoice compared with a purchase order, with traceable discrepancies.',
    service: { label: 'Systems integration', href: '/forward-deployed-engineering#systems' },
    visibility: 'draft',
  },
  {
    slug: 'knowledge-assistant',
    title: 'Enterprise Knowledge Assistant',
    summary: 'A searchable policy library with citations and an explicit no-evidence state.',
    service: { label: 'AI workflows', href: '/ai-agents' },
    visibility: 'draft',
  },
]

export const publicProjects = projects.filter((p) => p.visibility === 'public')

export const findPublicProject = (slug) => publicProjects.find((p) => p.slug === slug) ?? null
