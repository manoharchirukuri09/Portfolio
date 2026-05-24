import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <div className="page-wrapper page-enter">
      {/* Banner */}
      <section style={{ padding: '4rem 2rem 3rem', background: 'linear-gradient(150deg, #fafaf8, #f4f3ef)', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: '0.6rem' }}>03 — Projects</div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.08, marginBottom: '1rem', maxWidth: 680 }}>
            Three live projects.<br />
            <span style={{ color: '#2563eb' }}>Real code, real outcomes.</span>
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#38363d', lineHeight: 1.85, maxWidth: 560 }}>
            Each project below is fully deployed and publicly accessible. I'll walk you through the problem, my decisions, and what I measured.
          </p>
        </div>
      </section>

      {/* Project cards */}
      <section style={{ padding: '4rem 2rem', background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {projects.map((p, i) => <ProjectCard key={i} p={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ p }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: '#fafaf8', border: `1px solid ${hov ? p.color+'60' : '#e4e2dc'}`,
        borderRadius: 22, overflow: 'hidden',
        transition: 'all 0.3s', transform: hov ? 'translateY(-4px)' : 'none',
        boxShadow: hov ? `0 16px 50px ${p.color}16` : '0 2px 10px rgba(24,23,26,0.05)',
      }}>
      <div style={{ height: 5, background: p.color, opacity: hov ? 1 : 0.35, transition: 'opacity 0.3s' }} />
      <div className="project-card-grid" style={{ padding: '2.2rem 2.5rem' }}>
        <div>
          {/* Header row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.7rem', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: p.color, background: p.color+'14', padding: '0.2rem 0.7rem', borderRadius: 100, border: `1px solid ${p.color}30` }}>
              Project {p.num}
            </span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8' }}>{p.type} · {p.year}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#059669' }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#059669', animation: 'pulse 2s infinite' }} />
              {p.status}
            </span>
          </div>

          <h2 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.6rem', letterSpacing: '-0.02em', color: '#18171a', marginBottom: '0.5rem' }}>{p.name}</h2>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: p.color, marginBottom: '1.1rem', letterSpacing: '0.02em' }}>{p.tagline}</p>
          <p style={{ fontSize: '0.93rem', color: '#38363d', lineHeight: 1.82, marginBottom: '1.5rem', maxWidth: 620 }}>{p.overview}</p>

          {/* Impact metrics */}
          <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            {p.impact.map((m, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e4e2dc', borderRadius: 10, padding: '0.65rem 1rem', minWidth: 100 }}>
                <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.15rem', color: p.color, lineHeight: 1 }}>{m.metric}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: '#a09ca8', marginTop: '0.2rem' }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Stack */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.8rem' }}>
            {p.stack.map(t => <span key={t} className="tag">{t}</span>)}
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Link to={`/projects/${p.id}`} className="btn btn-dark">Read Case Study →</Link>
            <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-ghost">⌥ GitHub</a>
            <a href={p.live}   target="_blank" rel="noreferrer" className="btn btn-ghost">🌐 Live Demo</a>
          </div>
        </div>

        {/* Side icon column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', paddingTop: '0.3rem' }}>
          <IconBtn href={p.github} label="GitHub" icon="⌥" color={p.color} />
          <IconBtn href={p.live}   label="Live"   icon="↗" color="#059669" />
          <Link to={`/projects/${p.id}`}
            style={{ width: 42, height: 42, borderRadius: 11, background: '#18171a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.85rem', transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background='#38363d'}
            onMouseLeave={e => e.currentTarget.style.background='#18171a'}>→</Link>
        </div>
      </div>

      <style>{`@keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.3;}}`}</style>
    </div>
  );
}

function IconBtn({ href, label, icon, color }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target="_blank" rel="noreferrer" title={label}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ width: 42, height: 42, borderRadius: 11, background: hov ? '#fff' : '#eceae4', border: `1px solid ${hov ? color+'60' : '#e4e2dc'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: hov ? color : '#706d78', fontSize: '0.9rem', transition: 'all 0.2s', transform: hov ? 'scale(1.08)' : 'none' }}>
      {icon}
    </a>
  );
}
