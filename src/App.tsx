import { useState, type FormEvent } from 'react'
import {
  aiWorkflow, contact, experience, hobbies, profile, skills, work, workingStyle,
} from './data'

const nav = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top">{profile.name}</a>
      <nav aria-label="Sections">
        <ul>
          {nav.map((n) => (
            <li key={n.href}><a href={n.href}>{n.label}</a></li>
          ))}
        </ul>
      </nav>
      <a className="btn btn-small" href={profile.cvFile} download>Download CV</a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <h1>
          <span className="name">{profile.name}</span>
          <span className="role">{profile.role}</span>
        </h1>
        <p className="lede">{profile.intro}</p>
        <p className="where">Based in New Delhi, working remotely with teams in Europe and the US.</p>
        <div className="actions">
          <a className="btn" href={`mailto:${contact.email}`}>Email me</a>
          <a className="btn btn-quiet" href={profile.cvFile} download>Download CV (PDF)</a>
        </div>
        <ul className="hero-links">
          <li><a href={contact.github}>GitHub</a></li>
          <li><a href={contact.linkedin}>LinkedIn</a></li>
        </ul>
      </div>
      <img className="portrait" src={profile.photo} alt={`Portrait of ${profile.name}`} width={266} height={266} />
    </section>
  )
}

function WorkSection() {
  return (
    <section id="work" className="block">
      <h2>Work</h2>
      <ol className="work-list">
        {work.map((w) => (
          <li key={w.name} className="work-item">
            <div className="work-head">
              <h3>{w.name}</h3>
              <p className="kind">{w.kind}</p>
              <p className={`status s-${w.status.replace(/\s/g, '').toLowerCase()}`}>{w.status}</p>
              {w.link && <a className="work-link" href={w.link.href}>{w.link.label}</a>}
            </div>
            <div className="work-body">
              <p className="summary">{w.summary}</p>
              {w.points.length > 0 && (
                <ul className="points">
                  {w.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
              <p className="stack"><span>Built with</span> {w.stack.join(', ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section id="experience" className="block">
      <h2>Experience</h2>
      <ol className="timeline">
        {experience.map((r) => (
          <li key={`${r.org}-${r.from}`}>
            <p className="years">{r.from} – {r.to}</p>
            <div>
              <h3>{r.title}, {r.org}</h3>
              <p className="place">{r.place}</p>
              <ul className="points">
                {r.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function SkillsSection() {
  return (
    <section id="skills" className="block">
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group}>
            <dt>{s.group}</dt>
            <dd>{s.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
      <div className="how">
        <h3>How I work</h3>
        <p>{aiWorkflow}</p>
        <p>{workingStyle}</p>
      </div>
    </section>
  )
}

function ContactSection() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [opened, setOpened] = useState(false)

  function openDraft(e: FormEvent) {
    e.preventDefault()
    const subject = encodeURIComponent(name ? `Hello from ${name}` : 'Hello')
    const body = encodeURIComponent(message)
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setOpened(true)
  }

  return (
    <section id="contact" className="block contact">
      <h2>Contact</h2>
      <div className="contact-grid">
        <div>
          <p className="contact-lede">The fastest way to reach me is email.</p>
          <a className="big-email" href={`mailto:${contact.email}`}>{contact.email}</a>
          <dl className="contact-list">
            <div><dt>Phone</dt><dd><a href={`tel:${contact.phone.replace(/-/g, '')}`}>{contact.phone}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={contact.linkedin}>{contact.linkedinLabel}</a></dd></div>
            <div><dt>GitHub</dt><dd><a href={contact.github}>{contact.githubLabel}</a></dd></div>
          </dl>
          <p className="hobbies"><strong>Outside work:</strong> {hobbies.join(', ').toLowerCase()}.</p>
        </div>
        <form className="draft" onSubmit={openDraft}>
          <label htmlFor="f-name">Your name</label>
          <input id="f-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          <label htmlFor="f-msg">Message</label>
          <textarea id="f-msg" rows={6} required value={message} onChange={(e) => setMessage(e.target.value)} />
          <button className="btn" type="submit">Open email draft</button>
          <p className="form-note" role="status">
            {opened ? 'Your email app should now show the draft. Press send there.' : 'This opens a draft in your email app; nothing is sent from this page.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Header />
      <main>
        <Hero />
        <WorkSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </>
  )
}
