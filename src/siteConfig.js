// Single source of truth for brand + contact details.
// Swap these values to rebrand the whole site.

export const siteConfig = {
  brand: 'weaiforge',
  // One-line positioning used in a few meta spots.
  tagline: 'Forward-deployed engineers building software with companies and developing products of our own.',

  contactEmail: 'info@weaiforge.com',
  // Set to your real Calendly event URL to enable on-site scheduling.
  calendlyUrl: 'https://calendly.com/weaiforge-ai/discovery-call',
  // Opens a pre-filled email so the button always works. To use a scheduler
  // instead, set this to your Calendly / Cal.com link.
  bookingUrl:
    'mailto:info@weaiforge.com?subject=' +
    encodeURIComponent('Discovery call request') +
    '&body=' +
    encodeURIComponent(
      "Hi WeAIForge,\n\nI'd like to book a discovery call.\n\nName:\nCompany:\nThe problem we want to solve:\nPreferred times:\n",
    ),

  // Standalone service pages (own URL, own search ranking).
  pages: [
    { label: 'Our work', href: '/work' },
    { label: 'Forward-deployed engineering', href: '/forward-deployed-engineering' },
    { label: 'AI workflows', href: '/ai-agents' },
    { label: 'Insights', href: '/insights' },
    { label: 'Our products', href: '/#products' },
    { label: 'Contact', href: '/contact' },
  ],

  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  legalUpdated: 'October 21, 2026',

  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/weaiforge/' },
    { label: 'Instagram', href: 'https://www.instagram.com/weaiforge/' },
  ],

  // Primary navigation. Only link pages with useful content: About joins this
  // list once /about exists, and Products once there is enough to explore.
  nav: [
    { label: 'Our work', href: '/work' },
    { label: 'Services', href: '/#services' },
    { label: 'Insights', href: '/insights' },
  ],
  cta: { label: 'Work with us', href: '/contact' },
}
