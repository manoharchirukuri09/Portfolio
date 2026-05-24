import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/portfolio';

export default function ProjectDetail() {
  const { id } = useParams();
  const p = projects.find(x => x.id === id);

  if (!p) return (
    <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', marginBottom: '1rem' }}>Project not found</h2>
        <Link to="/projects" className="btn btn-primary">← All Projects</Link>
      </div>
    </div>
  );

  const idx   = projects.indexOf(p);
  const nextP = projects[(idx + 1) % projects.length];

  return (
    <div className="page-wrapper page-enter">

      {/* ── Hero ── */}
      <section style={{ padding: '4rem 2rem 3rem', background: 'linear-gradient(150deg, #fafaf8, #f4f3ef)', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <Link to="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#a09ca8', marginBottom: '1.8rem', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color='#18171a'}
            onMouseLeave={e => e.currentTarget.style.color='#a09ca8'}>
            ← All Projects
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: p.color, background: p.color+'14', padding: '0.2rem 0.75rem', borderRadius: 100, border: `1px solid ${p.color}30` }}>
              Case Study — Project {p.num}
            </span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8' }}>{p.type} · {p.year}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#059669' }}>
              <span style={{ width:5, height:5, borderRadius:'50%', background:'#059669', animation:'pulse 2s infinite' }} />Live
            </span>
          </div>

          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: '0.8rem', maxWidth: 720 }}>{p.name}</h1>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem', color: p.color, marginBottom: '1.5rem', letterSpacing: '0.02em' }}>{p.tagline}</p>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href={p.live}   target="_blank" rel="noreferrer" className="btn btn-primary">🌐 View Live Demo</a>
            <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-ghost">⌥ View on GitHub</a>
          </div>
        </div>
      </section>

      {/* ── Impact metrics ── */}
      <section style={{ background: '#fff', borderBottom: '1px solid #e4e2dc', padding: '2.5rem 2rem' }}>
        <div className="container">
          <div className="hero-stats-grid" style={{ gap: '1px', background: '#e4e2dc', border: '1px solid #e4e2dc', borderRadius: 14, overflow: 'hidden' }}>
            {p.impact.map((m, i) => (
              <MetricCell key={i} m={m} color={p.color} last={i === p.impact.length - 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Main content ── */}
      <section style={{ padding: '4rem 2rem', background: '#f4f3ef' }}>
        <div className="container">
          <div className="project-detail-layout">
            <div>
              {/* Overview */}
              <ContentBlock title="Overview" color={p.color}>
                <p style={{ fontSize: '0.97rem', color: '#38363d', lineHeight: 1.88 }}>{p.overview}</p>
              </ContentBlock>

              {/* Problem */}
              <ContentBlock title="The Problem" color={p.color}>
                <div style={{ background: '#fff8f0', border: '1px solid #fed7aa', borderRadius: 12, padding: '1.2rem 1.4rem', marginBottom: '0' }}>
                  <p style={{ fontSize: '0.95rem', color: '#92400e', lineHeight: 1.85 }}>{p.problem}</p>
                </div>
              </ContentBlock>

              {/* Solution */}
              <ContentBlock title="My Solution" color={p.color}>
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 12, padding: '1.2rem 1.4rem' }}>
                  <p style={{ fontSize: '0.95rem', color: '#14532d', lineHeight: 1.85 }}>{p.solution}</p>
                </div>
              </ContentBlock>

              {/* Features */}
              <ContentBlock title="Key Features" color={p.color}>
                <div className="grid-2col" style={{ gap: '0.6rem' }}>
                  {p.features.map((f, i) => (
                    <div key={i} style={{ background: '#fff', border: '1px solid #e4e2dc', borderRadius: 10, padding: '0.8rem 1rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                      <span style={{ color: p.color, fontSize: '0.7rem', flexShrink: 0, marginTop: '0.25rem' }}>▸</span>
                      <span style={{ fontSize: '0.84rem', color: '#38363d', lineHeight: 1.6 }}>{f}</span>
                    </div>
                  ))}
                </div>
              </ContentBlock>

              {/* Architecture */}
              <ContentBlock title="Architecture" color={p.color}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {p.architecture.map((a, i) => (
                    <div key={i} className="architecture-row" style={{ background: '#fff', border: '1px solid #e4e2dc', borderRadius: 12, padding: '1rem 1.2rem' }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: p.color, fontWeight: 500 }}>{a.layer}</span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#18171a', background: '#f4f3ef', padding: '0.2rem 0.6rem', borderRadius: 6, border: '1px solid #e4e2dc', textAlign: 'center' }}>{a.tech}</span>
                      <span style={{ fontSize: '0.83rem', color: '#706d78' }}>{a.desc}</span>
                    </div>
                  ))}
                </div>
              </ContentBlock>
            </div>

            {/* Sidebar */}
            <div style={{ position: 'sticky', top: 84 }}>
              <SidebarCard p={p} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Next project ── */}
      <section style={{ background: '#18171a', padding: '3.5rem 2rem' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#706d78', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>NEXT PROJECT</div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.5rem', color: '#fff' }}>{nextP.name}</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#706d78', marginTop: '0.25rem' }}>{nextP.tagline}</div>
            </div>
            <Link to={`/projects/${nextP.id}`} className="btn btn-primary">Read Case Study →</Link>
          </div>
        </div>
      </section>

      <style>{`@keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.3;}}`}</style>
    </div>
  );
}

function MetricCell({ m, color, last }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: hov ? '#f4f3ef' : '#fff', padding: '1.4rem 1.2rem', textAlign: 'center', borderRight: last ? 'none' : '1px solid #e4e2dc', transition: 'background 0.2s', cursor: 'default' }}>
      <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.8rem', color, lineHeight: 1 }}>{m.metric}</div>
      <div style={{ fontWeight: 600, fontSize: '0.78rem', color: '#18171a', marginTop: '0.3rem' }}>{m.label}</div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: '#a09ca8', marginTop: '0.15rem' }}>{m.note}</div>
    </div>
  );
}

function ContentBlock({ title, color, children }) {
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1.2rem' }}>
        <div style={{ width: 4, height: 22, background: color, borderRadius: 2, flexShrink: 0 }} />
        <h3 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.15rem', color: '#18171a' }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}

function SidebarCard({ p }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e4e2dc', borderRadius: 18, overflow: 'hidden', boxShadow: '0 4px 20px rgba(24,23,26,0.08)' }}>
      <div style={{ height: 4, background: p.color }} />
      <div style={{ padding: '1.5rem' }}>
        <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1rem', color: '#18171a', marginBottom: '1.2rem' }}>Project Details</div>

        {[['Type', p.type], ['Year', p.year], ['Status', p.status]].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', marginBottom: '0.75rem', borderBottom: '1px solid #f4f3ef' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{k}</span>
            <span style={{ fontSize: '0.83rem', color: '#18171a', fontWeight: 500 }}>{v}</span>
          </div>
        ))}

        <div style={{ marginBottom: '1.2rem' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Tech Stack</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {p.stack.map(t => <span key={t} className="tag" style={{ fontSize: '0.65rem' }}>{t}</span>)}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <a href={p.live} target="_blank" rel="noreferrer" style={{ display: 'block', textAlign: 'center', padding: '0.7rem', borderRadius: 10, background: p.color, color: '#fff', fontSize: '0.83rem', fontWeight: 600, transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.opacity='0.88'}
            onMouseLeave={e => e.currentTarget.style.opacity='1'}>
            🌐 View Live Demo
          </a>
          <a href={p.github} target="_blank" rel="noreferrer" style={{ display: 'block', textAlign: 'center', padding: '0.7rem', borderRadius: 10, background: '#f4f3ef', border: '1px solid #e4e2dc', color: '#18171a', fontSize: '0.83rem', fontWeight: 600, transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background='#18171a'; e.currentTarget.style.color='#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background='#f4f3ef'; e.currentTarget.style.color='#18171a'; }}>
            ⌥ View Source
          </a>
        </div>
      </div>
    </div>
  );
}
