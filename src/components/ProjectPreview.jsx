import { useSyncExternalStore } from 'react'
import { Arrow } from './PageShell'
import coLight from '../assets/work/customer-operations-light.webp'
import coDark from '../assets/work/customer-operations-dark.webp'
import sizes from '../assets/work/previews.json'

// Screens captured from the working build by scripts/capture-previews.mjs.
// Re-run it whenever a project's interface changes so previews stay accurate.
const screens = {
  'customer-operations': { light: coLight, dark: coDark, ...sizes['customer-operations'] },
}

// The colour mode lives on <html data-mode>, set before paint and changed by
// the theme switcher. Prerendered HTML can't know an explicit choice, so it
// falls back to the system preference; once mounted, the active mode decides.
function subscribe(onChange) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] })
  return () => observer.disconnect()
}
const currentMode = () => document.documentElement.dataset.mode ?? 'light'

export function Screen({ project, eager = false }) {
  const mode = useSyncExternalStore(subscribe, currentMode, () => null)
  const shot = screens[project.preview]
  if (!shot) return null
  const props = { alt: project.previewAlt, width: shot.width, height: shot.height, loading: eager ? 'eager' : 'lazy', decoding: 'async' }
  // One image is downloaded, never both.
  return <div className="screen">
    {mode
      ? <img src={mode === 'dark' ? shot.dark : shot.light} {...props}/>
      : <picture>
          <source media="(prefers-color-scheme: dark)" srcSet={shot.dark}/>
          <img src={shot.light} {...props}/>
        </picture>}
  </div>
}

export default function ProjectPreview({ project, headingLevel = 3, eager = false }) {
  const Heading = `h${headingLevel}`
  return <article className="project-preview">
    <a className="project-shot" href={project.path} tabIndex={-1} aria-hidden="true"><Screen project={project} eager={eager}/></a>
    <div className="project-copy">
      <p className="byline mono">{project.byline}</p>
      <Heading><a href={project.path}>{project.title}</a></Heading>
      <p className="project-summary">{project.summary} {project.functioning}</p>
      <ul className="project-behaviors">{project.behaviors.map((b) => <li key={b}>{b}</li>)}</ul>
      <div className="actions">
        <a className="button primary" href={project.path}>Try {project.title} <Arrow/></a>
        <a className="link" href={project.service.href}>Related service: {project.service.label} <Arrow/></a>
      </div>
    </div>
  </article>
}
