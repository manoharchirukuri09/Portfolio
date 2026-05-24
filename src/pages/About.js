import { useState } from 'react';
import { Link } from 'react-router-dom';
import { personal, education, leadership, certifications, valueProps } from '../data/portfolio';

export default function About() {
  return (
    <div className="page-wrapper page-enter">

      {/* ── Hero banner ── */}
      <section style={{ padding: '4rem 2rem 3rem', background: 'linear-gradient(150deg, #fafaf8, #f4f3ef)', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: '0.6rem' }}>About Me</div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: '1rem', maxWidth: 700 }}>
            A developer who builds things<br />
            <span style={{ color: '#2563eb' }}>that actually work in production.</span>
          </h1>
          <p style={{ fontSize: '1.08rem', color: '#38363d', lineHeight: 1.85, maxWidth: 580, fontWeight: 400 }}>
            Java Full Stack Developer. I care about clean architecture, measurable performance, and code that a team can maintain long after I've shipped it.
          </p>
        </div>
      </section>

      {/* ── Story + Photo ── */}
      <section style={{ padding: '4.5rem 2rem', background: '#fff', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="about-story-grid">
            <div>
              <div className="label" style={{ marginBottom: '0.6rem' }}>My Story</div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 900, marginBottom: '1.5rem' }}>How I got here</h2>

              <p style={{ color: '#38363d', fontSize: '0.97rem', lineHeight: 1.9, marginBottom: '1.2rem' }}>
                I started coding because I wanted to understand how things work — not just how to use them. During my B.Tech at Kalasalingam Academy, I built real applications, solved 300+ algorithm problems, and led technical events as <strong>Vice President of the Scorecraft Club</strong>.
              </p>
              <p style={{ color: '#38363d', fontSize: '0.97rem', lineHeight: 1.9, marginBottom: '1.2rem' }}>
                My projects — the <strong>Hotel Booking System</strong> and <strong>Doctor Appointment System</strong> — taught me that shipping isn't enough. I profiled real API response times, designed schemas that prevent double-bookings under concurrent load, and implemented JWT auth flows that hold up under edge cases.
              </p>
              <p style={{ color: '#38363d', fontSize: '0.97rem', lineHeight: 1.9 }}>
                I'm a <strong>full-stack developer</strong> who leans backend-heavy — Spring Boot, MySQL, REST API design — but equally comfortable in React and can own the entire feature from database to UI.
              </p>

              {/* Quick facts */}
              <div className="grid-2col" style={{ gap: '0.6rem', marginTop: '2.5rem' }}>
                {[
                  ['Education',    'B.Tech CSE — KARE University'],
                  ['Graduated',    'April 2026'],
                  ['CGPA',         '8.97 / 10.0'],
                  ['Location',     'Tamil Nadu, India'],
                  ['Availability', 'Immediately — full-time'],
                  ['Focus',        'Java Backend · Full Stack'],
                ].map(([k, v]) => (
                  <div key={k} style={{ background: '#f4f3ef', border: '1px solid #e4e2dc', borderRadius: 10, padding: '0.85rem 1.1rem' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{k}</div>
                    <div style={{ fontSize: '0.88rem', color: '#18171a', fontWeight: 500 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo */}
            <div>
              <div style={{ background: '#fff', border: '1px solid #e4e2dc', borderRadius: 20, overflow: 'hidden', boxShadow: '0 4px 24px rgba(24,23,26,0.1)', marginBottom: '1rem' }}>
                <img src={personal.photo} alt="Chirukuri Manohar"
                  style={{ width: '100%', height: 310, objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
                <div style={{ padding: '1.2rem 1.4rem' }}>
                  <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.05rem', color: '#18171a' }}>Chirukuri Manohar</div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#a09ca8', marginTop: '0.15rem' }}>Java Full Stack Developer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Education Timeline ── */}
      <section style={{ padding: '4.5rem 2rem', background: '#f4f3ef', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: '0.6rem' }}>Education</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 900, marginBottom: '0.6rem' }}>
            Academic background
          </h2>
          <p style={{ color: '#706d78', fontSize: '0.95rem', marginBottom: '2.8rem', maxWidth: 480 }}>
            From high school to university — a consistent track record of strong academic performance.
          </p>

          {/* Timeline */}
          <div style={{ position: 'relative', paddingLeft: '2rem' }}>
            {/* Vertical line */}
            <div style={{ position: 'absolute', left: 0, top: 24, bottom: 24, width: 2, background: 'linear-gradient(to bottom, #2563eb, #7c3aed, #059669)' }} />

            {education.map((edu, i) => (
              <EduTimelineCard key={i} edu={edu} i={i} last={i === education.length - 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── How I contribute ── */}
      <section style={{ padding: '4.5rem 2rem', background: '#fff', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: '0.6rem' }}>How I contribute</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 900, marginBottom: '0.75rem' }}>
            What I bring to your organisation
          </h2>
          <p style={{ color: '#706d78', fontSize: '0.97rem', marginBottom: '3rem', maxWidth: 520 }}>
            Four concrete capabilities I bring from day one — backed by real project outcomes, not buzzwords.
          </p>
          <div className="grid-2col" style={{ gap: '1.2rem' }}>
            {valueProps.map((v, i) => <ContribCard key={i} v={v} />)}
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section style={{ padding: '4rem 2rem', background: '#f4f3ef', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: '0.6rem' }}>Certifications</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 900, marginBottom: '2.5rem' }}>Verified credentials</h2>
          <div className="grid-2col" style={{ gap: '1rem' }}>
            {certifications.map((c, i) => <CertCard key={i} c={c} />)}
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section style={{ padding: '4rem 2rem', background: '#fff', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: '0.6rem' }}>Leadership</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 900, marginBottom: '2.5rem' }}>Beyond the keyboard</h2>
          <div className="grid-2col" style={{ gap: '1.2rem' }}>
            {leadership.map((l, i) => <LeadCard key={i} l={l} />)}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: '#18171a', padding: '4rem 2rem', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 580 }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '2.2rem', color: '#fff', marginBottom: '1rem' }}>Sounds like a fit?</h2>
          <p style={{ color: '#706d78', fontSize: '0.97rem', marginBottom: '2rem', lineHeight: 1.75 }}>
            Let's talk. I'm available for interviews immediately and can join within short notice.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <a href="/Chirukuri_Manohar_Resume.pdf" download="Chirukuri_Manohar_Resume.pdf"
              style={{ display:"inline-flex", alignItems:"center", gap:"0.45rem", padding:"0.65rem 1.5rem", borderRadius:10, background:"#fff", color:"#18171a", fontFamily:"Plus Jakarta Sans, sans-serif", fontSize:"0.88rem", fontWeight:700, textDecoration:"none", border:"1px solid rgba(255,255,255,0.2)", transition:"all 0.2s" }}
              onMouseEnter={e=>{e.currentTarget.style.background="#f0f0f0";e.currentTarget.style.transform="translateY(-1px)";}}
              onMouseLeave={e=>{e.currentTarget.style.background="#fff";e.currentTarget.style.transform="translateY(0)";}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download Resume
            </a>
            <Link to="/contact" className="btn btn-primary">Get in touch →</Link>
            <Link to="/projects" className="btn btn-ghost" style={{ color: '#a09ca8', borderColor: 'rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.04)' }}>
              See my projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Education Timeline Card ─────────────────────────────────────────────────
function EduTimelineCard({ edu, i, last }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ position: 'relative', marginBottom: last ? 0 : '1.5rem', paddingLeft: '2rem' }}>
      {/* Circle dot on timeline */}
      <div style={{
        position: 'absolute', left: -2.5 - 8, top: 18, width: 18, height: 18, borderRadius: '50%',
        background: hov ? edu.color : '#fff', border: `2.5px solid ${edu.color}`,
        transition: 'background 0.25s', zIndex: 1, flexShrink: 0,
        transform: 'translateX(-1.95rem)',
        boxShadow: hov ? `0 0 0 4px ${edu.color}20` : 'none',
      }} />

      <div style={{
        background: '#fff', border: `1px solid ${hov ? edu.color + '60' : '#e4e2dc'}`,
        borderRadius: 16, padding: '1.6rem 1.8rem',
        transition: 'all 0.25s', transform: hov ? 'translateX(4px)' : 'none',
        boxShadow: hov ? `0 6px 28px ${edu.color}14` : '0 1px 6px rgba(24,23,26,0.05)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: hov ? edu.color : '#e4e2dc', transition: 'background 0.25s' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span style={{ fontSize: '1.4rem' }}>{edu.icon}</span>
            <div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1rem', color: '#18171a', lineHeight: 1.3 }}>
                {edu.institution}
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#a09ca8', marginTop: '0.15rem' }}>
                {edu.degree}
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.3rem', color: edu.color, lineHeight: 1 }}>
              {edu.score.split(': ')[1]}
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: '#a09ca8', marginTop: '0.15rem' }}>
              {edu.score.split(': ')[0]}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid #f4f3ef' }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: '#a09ca8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Period</div>
            <div style={{ fontSize: '0.82rem', color: '#38363d', fontWeight: 500, marginTop: '0.15rem' }}>{edu.period}</div>
          </div>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: '#a09ca8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Location</div>
            <div style={{ fontSize: '0.82rem', color: '#38363d', fontWeight: 500, marginTop: '0.15rem' }}>{edu.location}</div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <span style={{ display: 'inline-block', background: '#f0fdf4', color: '#059669', border: '1px solid #bbf7d0', fontSize: '0.62rem', fontFamily: 'JetBrains Mono, monospace', padding: '0.2rem 0.6rem', borderRadius: 6 }}>
              ✓ {edu.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContribCard({ v }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: '#f4f3ef', border: `1px solid ${hov ? v.color + '50' : '#e4e2dc'}`,
        borderRadius: 16, padding: '2rem',
        transition: 'all 0.25s', transform: hov ? 'translateY(-3px)' : 'none',
        boxShadow: hov ? `0 8px 30px ${v.color}14` : '0 1px 4px rgba(24,23,26,0.04)',
        position: 'relative', overflow: 'hidden', cursor: 'default',
      }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: hov ? v.color : 'transparent', transition: 'background 0.25s' }} />
      <div style={{ fontSize: '1.6rem', marginBottom: '0.8rem' }}>{v.icon}</div>
      <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.05rem', color: '#18171a', marginBottom: '0.65rem' }}>{v.title}</div>
      <p style={{ fontSize: '0.9rem', color: '#706d78', lineHeight: 1.8 }}>{v.desc}</p>
    </div>
  );
}

function CertCard({ c }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: '#fff', border: `1px solid ${hov ? c.color + '50' : '#e4e2dc'}`,
        borderRadius: 14, padding: '1.3rem 1.5rem',
        display: 'flex', alignItems: 'center', gap: '1rem',
        transition: 'all 0.25s', transform: hov ? 'translateX(5px)' : 'none',
        boxShadow: hov ? `0 4px 18px ${c.color}14` : 'none',
        cursor: 'default', position: 'relative', overflow: 'hidden',
      }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: hov ? c.color : '#e4e2dc', transition: 'background 0.25s' }} />
      <div style={{ width: 44, height: 44, borderRadius: 10, background: hov ? c.color + '14' : '#f4f3ef', border: '1px solid #e4e2dc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem', flexShrink: 0, transition: 'all 0.25s' }}>{c.icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: '0.92rem', color: '#18171a' }}>{c.name}</div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#a09ca8', marginTop: '0.2rem' }}>{c.issuer}</div>
      </div>
      <a href={c.link} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
        style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', padding: '0.28rem 0.7rem', borderRadius: 7, background: hov ? c.color + '14' : '#f4f3ef', color: hov ? c.color : '#a09ca8', border: `1px solid ${hov ? c.color + '40' : '#e4e2dc'}`, transition: 'all 0.2s', flexShrink: 0, textDecoration: 'none' }}>
        Verify ↗
      </a>
    </div>
  );
}

function LeadCard({ l }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: '#f4f3ef', border: `1px solid ${hov ? '#18171a' : '#e4e2dc'}`,
        borderRadius: 16, padding: '1.8rem',
        transition: 'all 0.25s', transform: hov ? 'translateY(-3px)' : 'none',
        boxShadow: hov ? '0 8px 28px rgba(24,23,26,0.1)' : '0 1px 4px rgba(24,23,26,0.04)',
        cursor: 'default', position: 'relative',
      }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.2rem' }}>{l.icon}</span>
          <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1rem', color: '#18171a' }}>{l.role}</span>
        </div>
        <a href={l.link} target="_blank" rel="noreferrer"
          style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', padding: '0.25rem 0.6rem', borderRadius: 6, background: '#fff', color: '#a09ca8', border: '1px solid #e4e2dc', transition: 'all 0.2s', textDecoration: 'none' }}
          onMouseEnter={e => { e.currentTarget.style.background='#18171a'; e.currentTarget.style.color='#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background='#fff'; e.currentTarget.style.color='#a09ca8'; }}>
          Verify ↗
        </a>
      </div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#2563eb', marginBottom: '0.15rem' }}>{l.org}</div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8', marginBottom: '1.1rem' }}>{l.institution}</div>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        {l.bullets.map((b, i) => (
          <li key={i} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.85rem', color: '#706d78', alignItems: 'flex-start' }}>
            <span style={{ color: '#d4d1c8', flexShrink: 0, marginTop: '0.2rem' }}>—</span>{b}
          </li>
        ))}
      </ul>
    </div>
  );
}
