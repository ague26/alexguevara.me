import {
  stats,
  path,
  featured,
  work,
  principles,
  jobs,
  quotes,
  skills,
  resumeUrl,
  email,
  linkedin,
  github,
} from './data';

export default function Home() {
  return (
    <>
      <header className="wrap site-header">
        <a href="#top" className="brand">Alexander Guevara</a>
        <nav className="nav" aria-label="Main">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href={resumeUrl} target="_blank" rel="noopener">Résumé</a>
        </nav>
        <a href="#contact" className="btn btn-dark">Let’s chat</a>
      </header>

      <main>
        <section id="top" className="wrap hero">
          <div className="hello">
            <img src="/alex-headshot.jpg" alt="Alexander Guevara" className="avatar" width="64" height="64" />
            <div className="hello-text">
              <strong>Hey, I’m Alex.</strong>
              <span>Full-stack developer · Jersey City, NJ</span>
            </div>
          </div>
          <h1>I connect storefronts to the systems that <em>run the business.</em></h1>
          <p className="lede">
            For 7+ years I’ve built Shopify stores, booking sites and the POS, loyalty, CRM and email integrations
            behind them. I like the unglamorous work that saves a team hours every week — and I like explaining it in
            plain English.
          </p>
          <div className="btn-row">
            <a href="#contact" className="btn btn-accent">Get in touch</a>
            <a href="#work" className="btn btn-outline">See my work</a>
          </div>
        </section>

        <section className="wrap section" aria-label="Highlights">
          <div className="bento">
            {stats.map((s) => (
              <div key={s.label} className="tile stat">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="wrap section">
          <div className="about">
            <img
              src="/alex-about.jpg"
              alt="Alex sitting on a garden bench on a sunny day"
              className="about-photo"
              width="386"
              height="512"
              loading="lazy"
            />
            <div className="about-copy">
              <div className="eyebrow">A little about me</div>
              <h2 className="h2">I didn’t start in code. I started with people.</h2>
              <div className="about-body">
                <p>
                  I’m a proud first-generation Latino, born and raised in New York City. I studied Organizational
                  Communication at Fairfield University, where Professor Huntley became my mentor and showed me how
                  much one person’s guidance can change someone’s path. I’ve always loved hearing people’s stories —
                  everyone I meet has one worth telling.
                </p>
                <p>
                  In 2017 I joined a web development bootcamp and found the thing that clicked: building tools that
                  make someone’s day easier. Since then I’ve redesigned booking sites, wired POS systems to Shopify,
                  and taught other developers along the way.
                </p>
                <p>
                  That communication background is still my edge. I sit down with the people who use what I build —
                  the store manager, the support rep, the marketer — and I make sure the tech fits how they actually
                  work.
                </p>
              </div>
              <div className="signature" aria-hidden="true">— Alex</div>
            </div>
          </div>
          <ol className="path" aria-label="My path">
            {path.map((p) => (
              <li key={p.year} className={p.current ? 'current' : undefined}>
                <span className="path-year">{p.year}</span>
                <span className="path-label">{p.label}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="work" className="wrap section">
          <div className="section-head">
            <h2 className="h2">Selected work</h2>
            <p>A few projects I’m proud of — and what they changed for the people using them.</p>
          </div>

          <article className="tile feature">
            <div className="logo-panel">
              <img src={featured.img} alt={featured.alt} width="600" height="138" />
            </div>
            <div className="feature-copy">
              <div className="eyebrow">{featured.eyebrow}</div>
              <h3 className="feature-title">{featured.title}</h3>
              <p className="body">{featured.desc}</p>
              <div>
                <span className="metric">{featured.metric}</span> <span className="metric-label">{featured.metricLabel}</span>
              </div>
            </div>
          </article>

          <div className="bento">
            {work.map((w) => (
              <article key={w.title} className="tile card span2">
                <div className={w.logo ? 'card-media logo-panel' : 'card-media'}>
                  <img src={w.img} alt={w.alt} loading="lazy" />
                </div>
                <div className="card-body">
                  <div className="card-meta"><span>{w.client}</span><span>{w.year}</span></div>
                  <h3 className="card-title">{w.title}</h3>
                  <p className="card-desc">{w.desc}</p>
                  <div>
                    <span className="metric">{w.metric}</span> <span className="metric-label">{w.metricLabel}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section">
          <h2 className="h2">How I like to work</h2>
          <div className="cols3">
            {principles.map((p) => (
              <div key={p.n} className="tile principle">
                <div className="principle-n">{p.n}</div>
                <h3>{p.title}</h3>
                <p className="body">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="wrap section">
          <h2 className="h2">Experience</h2>
          {jobs.map((j) => (
            <div key={j.company + j.years} className="job">
              <div className="job-when">
                <strong>{j.years}</strong>
                <span>{j.place}</span>
              </div>
              <div className="job-what">
                <h3>{j.role} <span>· {j.company}</span></h3>
                <ul>
                  {j.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
            </div>
          ))}
          <a href={resumeUrl} className="btn btn-outline" download style={{ marginTop: 16, minHeight: 48 }}>
            Download the full résumé (PDF)
          </a>
        </section>

        <section className="wrap section">
          <h2 className="h2">Kind words</h2>
          <div className="cols2">
            {quotes.map((q) => (
              <figure key={q.name} className="tile quote">
                <div className="quote-mark" aria-hidden="true">“</div>
                <blockquote>{q.text}</blockquote>
                <figcaption>
                  <span className="initials" aria-hidden="true">{q.initials}</span>
                  <span className="quote-who">
                    <a href={q.url} target="_blank" rel="noopener">{q.name}</a>
                    <span>{q.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap section">
          <h2 className="h2">Toolkit</h2>
          <div className="bento">
            {skills.map((g) => (
              <div key={g.name} className="tile span2 skill-group">
                <h3 className="eyebrow" style={{ margin: 0 }}>{g.name}</h3>
                <ul className="chips">
                  {g.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
            <div className="tile span2 edu">
              <h3 className="eyebrow" style={{ margin: 0 }}>Education</h3>
              <div>
                <div className="edu-name">Fairfield University</div>
                <div className="edu-detail">B.A. Organizational Communication · Minors in Information Systems &amp; Philosophy · 2013</div>
              </div>
              <div>
                <div className="edu-name">Beginners Programmers</div>
                <div className="edu-detail">Web Development Bootcamp · 2017</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <div className="contact-grid">
            <div className="contact-intro">
              <span className="available"><span className="dot" aria-hidden="true" />Available now</span>
              <h2>Let’s grab a (virtual) coffee.</h2>
              <p className="contact-lede">
                I’m open to full-time, contract and freelance work — remote, hybrid or on-site. Hiring for a full-stack
                or Shopify role, or want to talk through a project? Tell me a bit about your team. I read every message
                myself and usually reply within a day.
              </p>
              <div className="signoff">
                <img src="/alex-headshot.jpg" alt="" className="avatar" width="64" height="64" loading="lazy" />
                <div className="hello-text">
                  <strong>Alexander Guevara</strong>
                  <span>Jersey City, NJ · Eastern Time</span>
                </div>
              </div>
              <div className="btn-row">
                <a href={linkedin} className="btn btn-ghost-light" target="_blank" rel="noopener">LinkedIn</a>
                <a href={github} className="btn btn-ghost-light" target="_blank" rel="noopener">GitHub</a>
                <a href={resumeUrl} className="btn btn-ghost-light" download>Résumé</a>
              </div>
            </div>

            <form
              className="form"
              name="contact"
              method="POST"
              action="/thanks/"
              data-netlify="true"
              netlify-honeypot="company-website"
              data-netlify-recaptcha="true"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>Leave this empty<input name="company-website" tabIndex={-1} autoComplete="off" /></label>
              </p>
              <label>
                Your name
                <input type="text" name="name" placeholder="Jane Smith" autoComplete="name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="jane@company.com" autoComplete="email" required />
              </label>
              <label>
                What are you working on?
                <textarea name="message" rows={4} placeholder="Tell me about the role or project…" required />
              </label>
              {/* Netlify injects the reCAPTCHA widget here at deploy time. dangerouslySetInnerHTML
                  keeps React from wiping that injected markup when the page hydrates. */}
              <div
                className="captcha"
                data-netlify-recaptcha="true"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{ __html: '' }}
              />
              <button type="submit" className="btn btn-light">Send message</button>
              <p className="form-note">
                Or email me directly: <a href={`mailto:${email}`}>{email}</a>
              </p>
            </form>
          </div>
          <div className="footer">
            <span>© {new Date().getFullYear()} Alexander Guevara · Made in Jersey City</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
