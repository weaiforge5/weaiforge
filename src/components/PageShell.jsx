import { useRef, useState } from 'react'
import { siteConfig } from '../siteConfig'
import ThemeSwitcher from './ThemeSwitcher'

const email = siteConfig.contactEmail

function Mark() {
  return <a className="wordmark" href="/" aria-label="WeAIForge home">
    <span aria-hidden="true"/>WeAIForge
  </a>
}

export function Arrow({ down = false }) {
  return <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d={down ? 'M10 2v15M3 10l7 7 7-7' : 'M4 16L16 4M4 4h12v12'}/>
  </svg>
}

// Marks the section a page belongs to: /work/customer-operations is in "Our work".
function current(href, path) {
  if (!path || href.includes('#')) return undefined
  return path === href || path.startsWith(href + '/') ? 'page' : undefined
}

function Header({ path }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  function dismiss(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }
  return <header onKeyDown={dismiss} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }}>
    <div className="wrap bar">
      <Mark/>
      <button ref={toggle} className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <nav id="nav" aria-label="Primary" className={open ? 'open' : ''}>
        {siteConfig.nav.map(({label, href}) => <a key={href} onClick={() => setOpen(false)} href={href} aria-current={current(href, path)}>{label}</a>)}
      </nav>
      <a className="button ink" href={siteConfig.cta.href} aria-current={current(siteConfig.cta.href, path)} onClick={() => setOpen(false)}>{siteConfig.cta.label} <Arrow/></a>
    </div>
  </header>
}

function Footer() {
  return <footer className="wrap">
    <div className="footer-main">
      <Mark/>
      {siteConfig.pages.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
      <a href={`mailto:${email}`}>{email}</a>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} WeAIForge</span>
      <a href="/privacy">Privacy</a><a href="/terms">Terms</a>
      <ThemeSwitcher/>
    </div>
  </footer>
}

export default function PageShell({ children, path }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header path={path}/>
    {children}
    <Footer/>
  </>
}
