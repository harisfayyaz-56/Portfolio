import { useEffect, useState } from 'react'
import { me, projects, experience, skills, honours } from './data.js'

function Clock() {
  const [t, setT] = useState('')
  useEffect(() => {
    const tick = () =>
      setT(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
        })
      )
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])
  return <span>{t} PKT</span>
}

export default function App() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard?.writeText(me.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-prompt">~/</span>haris-fayyaz
          </a>
          <nav className="nav">
            <a href="#about">about</a>
            <a href="#work">work</a>
            <a href="#experience">experience</a>
            <a href="#toolkit">toolkit</a>
            <a href="#contact">contact</a>
          </nav>
          <div className="status-pill">
            <span className="dot" />
            <span>Open to SWE & AI roles</span>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="hero-text">
            <div className="eyebrow">
              <span className="tag-mono">BS Computer Science @ FAST-NUCES</span>
              <span className="sep">·</span>
              <span className="tag-mono">Lahore · <Clock /></span>
            </div>
            <h1>
              <span className="hero-greeting">Hi, I'm</span>
              <span className="hero-name">Haris Fayyaz</span>
              <span className="accent-dot">.</span>
            </h1>
            <p className="lead">{me.summary}</p>
            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                View Projects
              </a>
              <a href="/Haris%20Fayyaz%20CV.pdf" target="_blank" rel="noreferrer" className="btn btn-ghost">
                Resume ↗
              </a>
              <a href={me.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                GitHub ↗
              </a>
              <a href={me.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="terminal-card" aria-label="Developer profile summary">
            <div className="terminal-bar">
              <span className="t-dot red" />
              <span className="t-dot yellow" />
              <span className="t-dot green" />
              <span className="t-title">profile.json</span>
            </div>
            <pre className="terminal-body">
              <code>
                <span className="c-brace">{'{'}</span>{'\n'}
                {'  '}<span className="c-key">"name"</span>: <span className="c-str">"{me.name}"</span>,{'\n'}
                {'  '}<span className="c-key">"degree"</span>: <span className="c-str">"BS Computer Science"</span>,{'\n'}
                {'  '}<span className="c-key">"university"</span>: <span className="c-str">"FAST-NUCES Lahore"</span>,{'\n'}
                {'  '}<span className="c-key">"graduation"</span>: <span className="c-num">2027</span>,{'\n'}
                {'  '}<span className="c-key">"focus"</span>: [<span className="c-str">"Full-Stack"</span>, <span className="c-str">"AI / RAG"</span>, <span className="c-str">"Systems"</span>]{'\n'}
                <span className="c-brace">{'}'}</span>
              </code>
            </pre>
          </div>
          <div className="hero-bottom">
            <a href="#about" className="scroll-cue">
              ↓ Scroll to explore
            </a>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-head">
            <div>
              <span className="section-kicker">01 / ABOUT ME</span>
              <h2>About Me</h2>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-text">
              {me.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="stats-stack">
              {me.stats.map((s) => (
                <div key={s.label} className="stat-card">
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-highlights" style={{ marginTop: '24px' }}>
            <div className="highlight-item">
              <span className="highlight-label">CORE STACK</span>
              <span className="highlight-val">React · TypeScript · Django · Python · Docker</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-label">RECENT RECOGNITION</span>
              <span className="highlight-val">Regional Finalist · Google AI Seekho 2026</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-label">EXPERIENCE</span>
              <span className="highlight-val">2× SWE Internships (Bookme, Dreamcast)</span>
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="section-head">
            <div>
              <span className="section-kicker">02 / PROJECTS</span>
              <h2>Selected Work</h2>
            </div>
          </div>

          <div className="projects-grid">
            {projects.map((p, i) => (
              <article key={p.title} className="project-card">
                <div className="project-top">
                  <span className="project-index">0{i + 1}</span>
                </div>
                <div className="project-header">
                  <h3>{p.title}</h3>
                  {p.year && <span className="project-year">{p.year}</span>}
                </div>
                <p className="project-kind">{p.kind}</p>
                <p className="project-desc">{p.desc}</p>
                <div className="project-footer">
                  <div className="stack-list">
                    {p.stack.map((s) => (
                      <span key={s} className="stack-pill">
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    {p.repo && (
                      <a
                        className="project-link code-link"
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {'</>'} Code ↗
                      </a>
                    )}
                    {p.link && (
                      <a
                        className="project-link"
                        href={p.link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {p.link.label} ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-head">
            <div>
              <span className="section-kicker">03 / EXPERIENCE</span>
              <h2>Internships & Honours</h2>
            </div>
          </div>

          <div className="timeline">
            {experience.map((e) => (
              <div className="timeline-item" key={e.org}>
                <div className="timeline-meta">
                  <span className="timeline-when">{e.when}</span>
                </div>
                <div className="timeline-content">
                  <h3>
                    {e.role} <span className="org">@ {e.org}</span>
                  </h3>
                  <ul>
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="honours-grid">
            {honours.map((h) => (
              <div key={h.t} className="honour-card">
                <span className="honour-badge">★ {h.t}</span>
                <p>{h.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="toolkit" className="section">
          <div className="section-head">
            <div>
              <span className="section-kicker">04 / TOOLKIT</span>
              <h2>Technical Stack</h2>
            </div>
          </div>

          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="skill-card">
                <h3>{group}</h3>
                <div className="skill-pills">
                  {items.map((item) => (
                    <span key={item} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-card">
            <span className="section-kicker">05 / CONTACT</span>
            <h2>Let's build something together.</h2>
            <p className="contact-sub">
              I'm currently open to Software Engineering & AI/ML opportunities, as well as collaborative projects, hackathons, and interesting engineering challenges. Feel free to reach out.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={'mailto:' + me.email}>
                {me.email} ↗
              </a>
              <button type="button" className="btn btn-ghost" onClick={copyEmail}>
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
              <a className="btn btn-ghost" href={'tel:' + me.phone.replace(/[^+\d]/g, '')}>
                {me.phone}
              </a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>© 2026 {me.name}</span>
          <span>Built with React & Vite</span>
        </footer>
      </main>
    </div>
  )
}
