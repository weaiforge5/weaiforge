import { useState } from 'react'
import { siteConfig } from '../siteConfig'

export function getCalendlyUrl(value) {
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.hostname !== 'calendly.com' || url.pathname === '/') return null
    return url
  } catch {
    return null
  }
}

export default function CalendlyBooking({ compact = false }) {
  const [opened, setOpened] = useState(false)
  const url = getCalendlyUrl(siteConfig.calendlyUrl)
  if (!url) return null

  return (
    <section id="book" className={`booking-section ${compact ? 'booking-compact' : ''}`} aria-labelledby="booking-title">
      <div>
        {!compact && <p className="eyebrow">LET’S FIND A TIME</p>}
        <h3 id="booking-title">Book a discovery call</h3>
        <p>We’ll talk through the project, your current setup and how we could work together.</p>
      </div>
      {opened ? (
        <div className="booking-calendar">
          <iframe src={url.toString()} title="Schedule a discovery call with WeAIForge on Calendly" />
          <p className="form-note">Calendar not loading? <a className="text-link" href={url.toString()} target="_blank" rel="noopener noreferrer">Open Calendly in a new tab ↗</a></p>
        </div>
      ) : (
        <div className="booking-launch">
          <button type="button" className="button primary" onClick={() => setOpened(true)}>Choose a time</button>
          <p className="form-note">Opens Calendly on this page.</p>
          <a className="text-link" href={url.toString()} target="_blank" rel="noopener noreferrer">Open Calendly in a new tab ↗</a>
        </div>
      )}
    </section>
  )
}
