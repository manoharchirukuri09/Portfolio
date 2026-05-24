import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { personal, stats, projects, valueProps } from '../data/portfolio';

const ROLES = ['Java Full Stack Developer', 'Spring Boot Engineer', 'React Developer', 'Backend Specialist'];

export default function Home() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text,    setText]    = useState('');
  const [typing,  setTyping]  = useState(true);
  const [mount,   setMount]   = useState(false);

  useEffect(() => { setTimeout(() => setMount(true), 80); }, []);

  useEffect(() => {
    const cur = ROLES[roleIdx];
    let t;
    if (typing) {
      if (text.length < cur.length) t = setTimeout(() => setText(cur.slice(0, text.length + 1)), 55);
      else t = setTimeout(() => setTyping(false), 2200);
    } else {
      if (text.length > 0) t = setTimeout(() => setText(text.slice(0, -1)), 28);
      else { setRoleIdx(i => (i + 1) % ROLES.length); setTyping(true); }
    }
    return () => clearTimeout(t);
  }, [text, typing, roleIdx]);

  return (
    <div className="page-wrapper page-enter">

      {/* ═══ HERO ═══ */}
      <section style={{
        minHeight: 'calc(100vh - 68px)',
        display: 'flex', alignItems: 'center',
        background: 'linear-gradient(150deg, #fafaf8 0%, #f4f3ef 40%, #eceae4 100%)',
        position: 'relative', overflow: 'hidden',
        padding: '3rem 2rem 5rem',
      }}>
        {/* Background grid */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(#e4e2dc 1px, transparent 1px), linear-gradient(90deg, #e4e2dc 1px, transparent 1px)',
          backgroundSize: '72px 72px', opacity: 0.45,
        }} />
        {/* Accent blobs */}
        <div style={{ position:'absolute', top:'8%', right:'4%', width:380, height:380, borderRadius:'50%', background:'radial-gradient(circle, rgba(37,99,235,0.07), transparent 70%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:'10%', left:'2%', width:280, height:280, borderRadius:'50%', background:'radial-gradient(circle, rgba(124,58,237,0.06), transparent 70%)', pointerEvents:'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-grid">

            {/* Left */}
            <div>
              {/* Available pill */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: '#fff', border: '1px solid #e4e2dc',
                borderRadius: 100, padding: '0.35rem 1rem', marginBottom: '2rem',
                boxShadow: '0 1px 6px rgba(24,23,26,0.07)',
                opacity: mount ? 1 : 0, transform: mount ? 'none' : 'translateY(10px)',
                transition: 'all 0.5s ease',
              }}>
                <span style={{ width:7, height:7, borderRadius:'50%', background:'#059669', animation:'pulse 2s infinite' }} />
                <span style={{ fontFamily:'JetBrains Mono, monospace', fontSize:'0.68rem', color:'#059669', letterSpacing:'0.08em' }}>
                  AVAILABLE FOR FULL-TIME ROLES
                </span>
              </div>

              {/* Name */}
              <h1 style={{
                fontFamily: 'Playfair Display, serif', fontSize: 'clamp(3.2rem, 7vw, 5.8rem)',
                fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.95,
                color: '#18171a', marginBottom: '0.8rem',
                opacity: mount ? 1 : 0, transform: mount ? 'none' : 'translateY(18px)',
                transition: 'all 0.6s ease 0.1s',
              }}>
                Chirukuri<br />
                <span style={{ color: '#2563eb' }}>Manohar</span>
              </h1>

              {/* Typewriter */}
              <div style={{
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.95rem',
                color: '#706d78', marginBottom: '1.6rem', minHeight: '1.5rem',
                opacity: mount ? 1 : 0, transition: 'opacity 0.5s ease 0.2s',
              }}>
                <span style={{ color: '#2563eb' }}>→ </span>
                {text}
                <span style={{ borderRight: '2px solid #2563eb', animation: 'blink 1s infinite', marginLeft: 1 }}> </span>
              </div>

              {/* Summary */}
              <p style={{
                fontSize: '1.07rem', color: '#38363d', lineHeight: 1.8, maxWidth: 510,
                marginBottom: '2.5rem', fontWeight: 400,
                opacity: mount ? 1 : 0, transform: mount ? 'none' : 'translateY(12px)',
                transition: 'all 0.6s ease 0.25s',
              }}>
                {personal.summary}
              </p>

              {/* CTAs */}
              <div style={{
                display: 'flex', gap: '0.75rem', flexWrap: 'wrap',
                opacity: mount ? 1 : 0, transform: mount ? 'none' : 'translateY(10px)',
                transition: 'all 0.6s ease 0.35s',
              }}>
                <Link to="/projects" className="btn btn-primary">View My Projects →</Link>
                <Link to="/about"    className="btn btn-ghost">About Me</Link>
                <a href="/Chirukuri_Manohar_Resume.pdf" download="Chirukuri_Manohar_Resume.pdf" className="btn btn-ghost" style={{ display:"inline-flex", alignItems:"center", gap:"0.4rem" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Resume</a>
                <a href={personal.github} target="_blank" rel="noreferrer" className="btn btn-ghost">GitHub ↗</a>
              </div>

              {/* Stats bar */}
              <div className="hero-stats-grid" style={{
                marginTop: '3.5rem', background: '#fff', borderRadius: 14,
                border: '1px solid #e4e2dc', overflow: 'hidden',
                boxShadow: '0 2px 10px rgba(24,23,26,0.06)',
                opacity: mount ? 1 : 0, transition: 'opacity 0.6s ease 0.5s',
              }}>
                {stats.map((s, i) => <StatCell key={i} s={s} i={i} last={i === stats.length - 1} />)}
              </div>
            </div>

            {/* Right: photo card */}
            <div style={{
              opacity: mount ? 1 : 0, transform: mount ? 'none' : 'scale(0.95) translateY(16px)',
              transition: 'all 0.7s ease 0.2s',
            }}>
              <PhotoCard />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ VALUE PROPS ═══ */}
      <section style={{ background: '#fff', borderTop: '1px solid #e4e2dc', borderBottom: '1px solid #e4e2dc', padding: '4.5rem 2rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="label">How I contribute</div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 900, marginTop: '0.5rem' }}>
              What I bring to your team
            </h2>
          </div>
          <div className="grid-4col">
            {valueProps.map((v, i) => <ValueCard key={i} v={v} delay={i * 0.07} />)}
          </div>
        </div>
      </section>

      {/* ═══ PROJECT PREVIEW ═══ */}
      <section style={{ padding: '5rem 2rem', background: '#f4f3ef' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem' }}>
            <div>
              <div className="label">03 — Projects</div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 900, marginTop: '0.5rem' }}>
                Live projects I've shipped
              </h2>
            </div>
            <Link to="/projects" className="btn btn-ghost">See all projects →</Link>
          </div>

          <div className="grid-3col">
            {projects.map((p, i) => <ProjectPreviewCard key={i} p={p} />)}
          </div>
        </div>
      </section>

      {/* ═══ CTA STRIP ═══ */}
      <section style={{ background: '#18171a', padding: '4.5rem 2rem', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 620 }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, color: '#fff', marginBottom: '1rem' }}>
            Ready to build together?
          </h2>
          <p style={{ color: '#706d78', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.75 }}>
            I'm actively looking for a full-time software engineering role where I can contribute from day one.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <Link to="/contact" className="btn btn-primary">Get in touch →</Link>
            <Link to="/about"   className="btn btn-ghost" style={{ color: '#a09ca8', borderColor: 'rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.04)' }}>
              Learn more about me
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.35;} }
        @keyframes blink  { 0%,100%{opacity:1;} 50%{opacity:0;} }
      `}</style>
    </div>
  );
}

function StatCell({ s, i, last }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        padding: '1.2rem 1rem', cursor: 'default', textAlign: 'center',
        borderRight: last ? 'none' : '1px solid #e4e2dc',
        background: hov ? '#f4f3ef' : '#fff', transition: 'background 0.2s',
      }}>
      <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.8rem', color: '#2563eb', lineHeight: 1 }}>{s.value}</div>
      <div style={{ fontWeight: 600, fontSize: '0.78rem', color: '#18171a', marginTop: '0.3rem' }}>{s.label}</div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: '#a09ca8', marginTop: '0.1rem' }}>{s.note}</div>
    </div>
  );
}

function ValueCard({ v, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? '#fafaf8' : '#fff', border: `1px solid ${hov ? v.color+'50' : '#e4e2dc'}`,
        borderRadius: 16, padding: '1.8rem 1.6rem',
        transition: 'all 0.25s', transform: hov ? 'translateY(-4px)' : 'none',
        boxShadow: hov ? `0 8px 30px ${v.color}14` : '0 1px 4px rgba(24,23,26,0.04)',
        position: 'relative', overflow: 'hidden', cursor: 'default',
        animation: `fadeUp 0.5s ease ${delay}s both`,
      }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: hov ? v.color : 'transparent', transition: 'background 0.25s' }} />
      <div style={{ fontSize: '1.5rem', marginBottom: '0.8rem' }}>{v.icon}</div>
      <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1rem', color: '#18171a', marginBottom: '0.6rem' }}>{v.title}</div>
      <p style={{ fontSize: '0.85rem', color: '#706d78', lineHeight: 1.75 }}>{v.desc}</p>
    </div>
  );
}

function ProjectPreviewCard({ p }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: '#fff', border: `1px solid ${hov ? p.color+'60' : '#e4e2dc'}`,
        borderRadius: 18, overflow: 'hidden',
        transition: 'all 0.3s', transform: hov ? 'translateY(-5px)' : 'none',
        boxShadow: hov ? `0 12px 40px ${p.color}18` : '0 2px 8px rgba(24,23,26,0.05)',
      }}>
      <div style={{ height: 5, background: p.color, opacity: hov ? 1 : 0.3, transition: 'opacity 0.3s' }} />
      <div style={{ padding: '1.6rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
          <span className="label">{p.type}</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8' }}>{p.year}</span>
        </div>
        <h3 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.1rem', color: '#18171a', marginBottom: '0.5rem' }}>{p.name}</h3>
        <p style={{ fontSize: '0.83rem', color: '#706d78', lineHeight: 1.7, marginBottom: '1.2rem' }}>{p.tagline}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.4rem' }}>
          {p.stack.slice(0, 4).map(t => <span key={t} className="tag">{t}</span>)}
          {p.stack.length > 4 && <span className="tag">+{p.stack.length - 4}</span>}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link to={`/projects/${p.id}`} style={{ flex: 1, textAlign: 'center', padding: '0.55rem', borderRadius: 9, background: '#18171a', color: '#fff', fontSize: '0.8rem', fontWeight: 600, transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background='#38363d'}
            onMouseLeave={e => e.currentTarget.style.background='#18171a'}>
            Case Study →
          </Link>
          <a href={p.live} target="_blank" rel="noreferrer"
            style={{ padding: '0.55rem 0.85rem', borderRadius: 9, background: '#f4f3ef', border: '1px solid #e4e2dc', color: '#706d78', fontSize: '0.8rem', fontWeight: 600, transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor=p.color; e.currentTarget.style.color=p.color; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='#e4e2dc'; e.currentTarget.style.color='#706d78'; }}>
            Live ↗
          </a>
        </div>
      </div>
    </div>
  );
}

function PhotoCard() {
  const [hov, setHov] = useState(false);
  return (
    <div>
      <div style={{ background: '#fff', border: '1px solid #e4e2dc', borderRadius: 22, overflow: 'hidden', boxShadow: '0 8px 32px rgba(24,23,26,0.12)' }}>
        <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ position: 'relative', overflow: 'hidden' }}>
          <img src={personal.photo} alt="Chirukuri Manohar"
            style={{ width: '100%', height: 320, objectFit: 'cover', objectPosition: 'center top', display: 'block', transition: 'transform 0.5s', transform: hov ? 'scale(1.04)' : 'scale(1)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 70, background: 'linear-gradient(to top, rgba(255,255,255,0.95), transparent)' }} />
        </div>
        <div style={{ padding: '1.4rem 1.6rem' }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.2rem', color: '#18171a' }}>Chirukuri Manohar</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#a09ca8', marginTop: '0.2rem', letterSpacing: '0.05em' }}>Java Full Stack Developer</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1rem' }}>
            {['Spring Boot','React','MySQL','JWT'].map(t => <span key={t} className="tag">{t}</span>)}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.2rem' }}>
            <a href={personal.github} target="_blank" rel="noreferrer"
              style={{ flex: 1, textAlign: 'center', padding: '0.6rem', borderRadius: 10, background: '#18171a', color: '#fff', fontSize: '0.8rem', fontWeight: 600, transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background='#38363d'}
              onMouseLeave={e => e.currentTarget.style.background='#18171a'}>GitHub ↗</a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer"
              style={{ flex: 1, textAlign: 'center', padding: '0.6rem', borderRadius: 10, background: '#f4f3ef', border: '1px solid #e4e2dc', color: '#18171a', fontSize: '0.8rem', fontWeight: 600, transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background='#2563eb'; e.currentTarget.style.color='#fff'; e.currentTarget.style.borderColor='#2563eb'; }}
              onMouseLeave={e => { e.currentTarget.style.background='#f4f3ef'; e.currentTarget.style.color='#18171a'; e.currentTarget.style.borderColor='#e4e2dc'; }}>LinkedIn ↗</a>
          </div>
        </div>
      </div>
      <div style={{ marginTop: '0.9rem', background: '#2563eb', borderRadius: 14, padding: '1rem 1.3rem', display: 'flex', alignItems: 'center', gap: '0.8rem', boxShadow: '0 4px 18px rgba(37,99,235,0.28)' }}>
        <span style={{ fontSize: '1.3rem' }}>🎓</span>
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.82rem', color: '#fff' }}>B.Tech CSE — Completed 2026</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.1rem' }}>KARE University · CGPA 8.97</div>
        </div>
      </div>
    </div>
  );
}
