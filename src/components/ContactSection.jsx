import { useState } from 'react'
import { siteConfig } from '../siteConfig'
import CalendlyBooking from './CalendlyBooking'
import { Arrow } from './PageShell'

const email = siteConfig.contactEmail

// Only a project slug from the registry reaches this component, never sample
// data or visitor edits, so the subject line can't carry them.
export function mailtoFor(project) {
  const subject = project ? `Project enquiry: something like ${project.title}` : 'Project enquiry'
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`
}

function Enquiry({ project }) {
  const [status, setStatus] = useState('idle')
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!response.ok) throw new Error()
      setStatus('sent')
      form.reset()
    } catch { setStatus('error') }
  }

  return <form onSubmit={submit} aria-busy={status === 'sending'}>
    <h3>Send an enquiry</h3>
    <label>Your name<input required maxLength="100" name="name" autoComplete="name"/></label>
    <label>Work email<input required type="email" maxLength="254" name="email" autoComplete="email"/></label>
    <label>What kind of work?<select name="interest">
      <option value="Forward-deployed engineering">Forward-deployed engineering</option>
      <option value="Workflow development">AI workflows</option>
      <option value="Discovery and prototype">Discovery and prototyping</option>
    </select></label>
    <label>What are you trying to build?<textarea required minLength="10" maxLength="5000" name="message" rows="4"
      defaultValue={project ? `Something like your ${project.title} project: ` : undefined}/></label>
    <label className="trap" aria-hidden="true">Leave this blank<input name="website" tabIndex={-1} autoComplete="off"/></label>
    <button className="button primary" disabled={status === 'sending'} type="submit">{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
    <p className="form-note" role="status">{status === 'sent' ? 'Thank you for getting in touch.' : status === 'error' ? 'Your enquiry was not sent. Please try again or email us directly.' : 'Please omit passwords, customer records and confidential information.'}</p>
  </form>
}

// The booking and enquiry panel shared by the homepage, service pages and /contact.
export function ContactOptions({ project = null }) {
  return <div>
    <CalendlyBooking compact/>
    {import.meta.env.VITE_CONTACT_ENABLED === 'true' && <Enquiry project={project}/>}
  </div>
}

export default function ContactSection() {
  return <section id="contact" className="band">
    <div className="wrap block split">
      <div>
        <p className="label">Work with us</p>
        <h2>What are you trying to build?</h2>
        <p>Tell us who needs it, what you’ve tried and where you could use an engineer. A short email is enough.</p>
        <a className="link" href={`mailto:${email}`}>{email} <Arrow/></a>
      </div>
      <ContactOptions/>
    </div>
  </section>
}
