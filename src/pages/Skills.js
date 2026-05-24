import { useState } from 'react';
import { Link } from 'react-router-dom';
import { skillGroups, personal } from '../data/portfolio';

export default function Skills() {
  return (
    <div className="page-wrapper page-enter">
      <section style={{ padding: '4rem 2rem 3rem', background: 'linear-gradient(150deg, #fafaf8, #f4f3ef)', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: '0.6rem' }}>04 — Skills</div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.08, marginBottom: '1rem', maxWidth: 640 }}>
            My technical stack,<br />
            <span style={{ color: '#2563eb' }}>honestly assessed.</span>
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#38363d', lineHeight: 1.85, maxWidth: 540 }}>
            These are the tools I use on real projects — not a keyword-stuffed list, but what I actually know and what I've shipped with.
          </p>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', background: '#fff', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="grid-3col">
            {skillGroups.map((g, i) => <SkillCard key={i} g={g} />)}
          </div>
        </div>
      </section>

      {/* Proficiency breakdown */}
      <section style={{ padding: '4rem 2rem', background: '#f4f3ef', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: '0.6rem' }}>Proficiency</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 900, marginBottom: '2.5rem' }}>How I'd rate myself</h2>
          <div className="grid-2col" style={{ gap: '1rem' }}>
            {[
              { skill: 'Java',              pct: 85, note: 'Primary language — OOP, collections, streams, Spring Boot' },
              { skill: 'Spring Boot',        pct: 80, note: 'REST APIs, Security, JPA, JWT — built a full booking system' },
              { skill: 'MySQL',              pct: 78, note: 'Schema design, indexing, query optimization, 3NF normalization' },
              { skill: 'React',              pct: 72, note: 'Hooks, state management, routing, component architecture' },
              { skill: 'JavaScript',         pct: 75, note: 'Vanilla JS, DOM manipulation, LocalStorage, async patterns' },
              { skill: 'Data Structures',    pct: 82, note: '300+ problems — arrays, trees, graphs, DP, greedy' },
              { skill: 'REST API Design',    pct: 80, note: 'RESTful conventions, versioning, error handling, JWT auth' },
              { skill: 'Git & GitHub',       pct: 78, note: 'Branching, PRs, commit discipline, GitHub Actions basics' },
            ].map((r, i) => <ProfBar key={i} r={r} />)}
          </div>
        </div>
      </section>

      {/* Learning */}
      <section style={{ padding: '4rem 2rem', background: '#fff' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="label" style={{ marginBottom: '0.6rem' }}>Currently learning</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 900, marginBottom: '2rem' }}>What I'm building on</h2>
          <div className="grid-3col" style={{ gap: '1rem', marginBottom: '3rem' }}>
            {[
              { icon: '🐳', label: 'Docker', note: 'Containerizing Spring Boot apps' },
              { icon: '☁️',  label: 'AWS',    note: 'EC2, S3, RDS fundamentals'      },
              { icon: '⚙️', label: 'CI/CD',  note: 'GitHub Actions pipelines'       },
            ].map(l => (
              <div key={l.label} style={{ background: '#f4f3ef', border: '1px solid #e4e2dc', borderRadius: 14, padding: '1.4rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{l.icon}</div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#18171a', marginBottom: '0.3rem' }}>{l.label}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8' }}>{l.note}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <Link to="/projects" className="btn btn-primary">See my projects →</Link>
            <Link to="/contact"  className="btn btn-ghost">Get in touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function SkillCard({ g }) {
  const [hov, setHov] = useState(false);
  const [hovTag, setHovTag] = useState(null);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: '#fff', border: `1px solid ${hov ? g.color+'50' : '#e4e2dc'}`,
        borderRadius: 18, padding: '1.8rem',
        transition: 'all 0.25s', transform: hov ? 'translateY(-4px)' : 'none',
        boxShadow: hov ? `0 10px 36px ${g.color}16` : '0 1px 4px rgba(24,23,26,0.04)',
        position: 'relative', overflow: 'hidden', cursor: 'default',
      }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: hov ? g.color : 'transparent', transition: 'background 0.25s' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1.2rem' }}>
        <div style={{ width: 42, height: 42, borderRadius: 11, background: hov ? g.color+'14' : '#f4f3ef', border: '1px solid #e4e2dc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', transition: 'all 0.25s' }}>
          {g.icon}
        </div>
        <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1rem', color: '#18171a' }}>{g.label}</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {g.tags.map(t => (
          <span key={t} onMouseEnter={() => setHovTag(t)} onMouseLeave={() => setHovTag(null)}
            className="tag"
            style={{ fontSize: '0.7rem', background: hovTag === t ? g.color+'14' : '#f4f3ef', color: hovTag === t ? g.color : '#706d78', borderColor: hovTag === t ? g.color+'40' : '#e4e2dc', transition: 'all 0.18s', cursor: 'default' }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProfBar({ r }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: '#fff', border: `1px solid ${hov ? '#2563eb50' : '#e4e2dc'}`, borderRadius: 14, padding: '1.3rem 1.5rem', transition: 'all 0.2s', cursor: 'default', boxShadow: hov ? '0 4px 18px rgba(37,99,235,0.1)' : 'none' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#18171a' }}>{r.skill}</span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#2563eb', fontWeight: 500 }}>{r.pct}%</span>
      </div>
      <div style={{ background: '#f4f3ef', borderRadius: 4, height: 5, marginBottom: '0.65rem', overflow: 'hidden' }}>
        <div style={{ height: '100%', borderRadius: 4, background: `linear-gradient(90deg, #2563eb, #7c3aed)`, width: `${r.pct}%`, transition: 'width 0.6s ease' }} />
      </div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8', lineHeight: 1.5 }}>{r.note}</div>
    </div>
  );
}
