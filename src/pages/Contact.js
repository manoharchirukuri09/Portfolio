import { useState } from 'react';
import { Link } from 'react-router-dom';
import { personal } from '../data/portfolio';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyText = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <div className="page-wrapper page-enter">
      
      {/* ── Top banner ── */}
      <section style={{ padding: '4rem 2rem 3.5rem', background: 'linear-gradient(150deg, #fafaf8, #f4f3ef)', borderBottom: '1px solid #e4e2dc' }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="label" style={{ marginBottom: '0.6rem' }}>Hire Me</div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.06, marginBottom: '1rem' }}>
            Let's start a conversation.<br />
            <span style={{ color: '#2563eb' }}>How can I help your team succeed?</span>
          </h1>
          <p style={{ fontSize: '1.08rem', color: '#706d78', lineHeight: 1.8, maxWidth: 580 }}>
            I am actively seeking a full-time software engineering role. Connect with me directly below, or read on to see how I can add immediate value to your engineering team.
          </p>
        </div>
      </section>

      {/* ── Main layout ── */}
      <section style={{ padding: '4rem 2rem 5rem', background: '#fff' }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="contact-layout-grid">

            {/* ── Left Column (Direct Contacts & Value Props) ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              
              {/* Direct Contacts Card */}
              <div>
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', fontWeight: 800, color: '#18171a', marginBottom: '1.2rem' }}>
                  Direct Channels
                </h2>
                
                <div className="grid-2col" style={{ gap: '1rem' }}>
                  
                  {/* Email Card */}
                  <div style={{ background: '#fafaf8', border: '1px solid #e4e2dc', borderRadius: 16, padding: '1.25rem', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 110 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        <span style={{ fontSize: '1.1rem' }}>📧</span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</span>
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#18171a', wordBreak: 'break-all' }}>
                        {personal.email}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                      <a href={`mailto:${personal.email}`} className="btn btn-primary" style={{ padding: '0.35rem 0.8rem', fontSize: '0.75rem', flex: 1, textDecoration: 'none', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        Email Me ↗
                      </a>
                      <button onClick={() => copyText(personal.email, 'email')} style={{ padding: '0.35rem 0.8rem', fontSize: '0.75rem', background: '#fff', border: '1px solid #e4e2dc', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s', flex: 1, fontWeight: 600 }}>
                        {copiedEmail ? '✓ Copied!' : 'Copy Email'}
                      </button>
                    </div>
                  </div>

                  {/* Phone Card */}
                  <div style={{ background: '#fafaf8', border: '1px solid #e4e2dc', borderRadius: 16, padding: '1.25rem', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 110 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        <span style={{ fontSize: '1.1rem' }}>📞</span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Phone Call</span>
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#18171a' }}>
                        {personal.phone}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                      <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} className="btn btn-primary" style={{ padding: '0.35rem 0.8rem', fontSize: '0.75rem', flex: 1, textDecoration: 'none', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        Call Me ↗
                      </a>
                      <button onClick={() => copyText(personal.phone, 'phone')} style={{ padding: '0.35rem 0.8rem', fontSize: '0.75rem', background: '#fff', border: '1px solid #e4e2dc', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s', flex: 1, fontWeight: 600 }}>
                        {copiedPhone ? '✓ Copied!' : 'Copy Phone'}
                      </button>
                    </div>
                  </div>

                  {/* LinkedIn Link Card */}
                  <a href={personal.linkedin} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 16, padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 110, transition: 'all 0.2s' }}
                     onMouseEnter={e => { e.currentTarget.style.borderColor = '#2563eb'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                     onMouseLeave={e => { e.currentTarget.style.borderColor = '#bfdbfe'; e.currentTarget.style.transform = 'none'; }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        <span style={{ fontSize: '1.1rem' }}>💼</span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>LinkedIn</span>
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1e40af' }}>
                        /in/manoharchirukuri
                      </div>
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2563eb', display: 'flex', alignItems: 'center', gap: '0.2rem', marginTop: '1rem' }}>
                      Go to LinkedIn Profile ↗
                    </div>
                  </a>

                  {/* GitHub Link Card */}
                  <a href={personal.github} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', background: '#f4f3ef', border: '1px solid #e4e2dc', borderRadius: 16, padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 110, transition: 'all 0.2s' }}
                     onMouseEnter={e => { e.currentTarget.style.borderColor = '#18171a'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                     onMouseLeave={e => { e.currentTarget.style.borderColor = '#e4e2dc'; e.currentTarget.style.transform = 'none'; }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        <span style={{ fontSize: '1.1rem' }}>⌥</span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#706d78', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>GitHub</span>
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#18171a' }}>
                        /manoharchirukuri09
                      </div>
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#18171a', display: 'flex', alignItems: 'center', gap: '0.2rem', marginTop: '1rem' }}>
                      Go to GitHub Repos ↗
                    </div>
                  </a>

                </div>
              </div>

              {/* How I Contribute Section */}
              <div>
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', fontWeight: 800, color: '#18171a', marginBottom: '0.4rem' }}>
                  How I Can Contribute to Your Company
                </h2>
                <p style={{ fontSize: '0.92rem', color: '#706d78', lineHeight: 1.7, marginBottom: '1.8rem' }}>
                  I focus on writing production-ready, clean Java backend and full-stack solutions. Here are four ways I will add value to your team from day one:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  
                  {[
                    {
                      icon: '☕',
                      title: 'Production-Grade Java and Spring Boot backend development',
                      desc: 'Design and write robust REST APIs with clean 3-tier layering (Controller → Service → Repository). Experienced in securing systems with JWT authentication, Spring Security filter chains, and managing clean stateless authentication.',
                      color: '#2563eb'
                    },
                    {
                      icon: '🗄️',
                      title: 'Optimized MySQL relational database systems',
                      desc: 'Build normalized MySQL schemas (up to 3NF) with performance in mind. Skilled in writing indexed queries, diagnosing slow operations (cut latencies by ~33% in booking APIs), and preventing double-booking write conflicts using database-level row locking.',
                      color: '#7c3aed'
                    },
                    {
                      icon: '🎨',
                      title: 'End-to-End React frontend integration',
                      desc: 'Develop fast, responsive React applications with role-based routing guards, clear state definitions, and dynamic dashboards. I build clean UIs that tie smoothly into backend endpoints for seamless user flows.',
                      color: '#059669'
                    },
                    {
                      icon: '🧠',
                      title: 'Algorithmic efficiency and software fundamentals',
                      desc: 'Apply strong Computer Science principles (OOP, DBMS, OS, Computer Networks) and problem-solving abilities (300+ problems solved across DSA platforms) to ensure execution path code is efficient, scalable, and handles edge cases gracefully.',
                      color: '#d97706'
                    }
                  ].map((item, index) => (
                    <div key={index} style={{ background: '#fff', border: '1px solid #e4e2dc', borderRadius: 16, padding: '1.5rem', display: 'flex', gap: '1.2rem', alignItems: 'flex-start', transition: 'all 0.25s', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: item.color }} />
                      <div style={{ width: 42, height: 42, borderRadius: 10, background: `${item.color}09`, border: `1px solid ${item.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
                        {item.icon}
                      </div>
                      <div>
                        <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.05rem', fontWeight: 700, color: '#18171a', marginBottom: '0.45rem' }}>
                          {item.title}
                        </h3>
                        <p style={{ fontSize: '0.86rem', color: '#706d78', lineHeight: 1.7 }}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}

                </div>
              </div>

            </div>

            {/* ── Right Column (Sidebar Summary Cards) ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              
              {/* Profile Card */}
              <div style={{ background: '#fff', border: '1px solid #e4e2dc', borderRadius: 18, overflow: 'hidden', boxShadow: '0 2px 12px rgba(24,23,26,0.07)' }}>
                <div style={{ height: 4, background: 'linear-gradient(90deg, #2563eb, #7c3aed)' }} />
                <div style={{ padding: '1.4rem' }}>
                  <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'center', marginBottom: '1.2rem' }}>
                    <img src={personal.photo} alt="Manohar" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', objectPosition: 'center top', border: '2px solid #e4e2dc', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '0.98rem', color: '#18171a' }}>Chirukuri Manohar</div>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8', marginTop: '0.15rem' }}>Java Full Stack Developer</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.3rem' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#059669', animation: 'pulse 2s infinite' }} />
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: '#059669' }}>Available now</span>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#706d78', lineHeight: 1.6, marginBottom: '0rem' }}>
                    Completed B.Tech in CSE (2026) with strong practical full-stack project deployment experience.
                  </p>
                </div>
              </div>

              {/* Quick Facts Card */}
              <div style={{ background: '#fff', border: '1px solid #e4e2dc', borderRadius: 18, padding: '1.4rem', boxShadow: '0 2px 10px rgba(24,23,26,0.05)' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#a09ca8', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Quick Facts</div>
                {[
                  { icon: '🎓', label: 'Education',    value: 'B.Tech CSE — 2026' },
                  { icon: '📊', label: 'CGPA',         value: '8.97 / 10.0'       },
                  { icon: '📍', label: 'Location',     value: 'Tamil Nadu, India'  },
                  { icon: '⚡', label: 'Notice Period', value: 'Immediately ready' },
                  { icon: '💻', label: 'Primary Stack', value: 'Java · Spring Boot · React' },
                ].map((f, i, arr) => (
                  <div key={i} style={{ display: 'flex', gap: '0.7rem', paddingBottom: i < arr.length-1 ? '0.75rem' : 0, marginBottom: i < arr.length-1 ? '0.75rem' : 0, borderBottom: i < arr.length-1 ? '1px solid #f4f3ef' : 'none', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '0.9rem', flexShrink: 0, marginTop: '0.1rem' }}>{f.icon}</span>
                    <div>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.6rem', color: '#a09ca8', marginBottom: '0.1rem' }}>{f.label}</div>
                      <div style={{ fontSize: '0.82rem', color: '#18171a', fontWeight: 500 }}>{f.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Response Promise Card */}
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 16, padding: '1.2rem 1.4rem' }}>
                <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '0.95rem', color: '#1e40af', marginBottom: '0.5rem' }}>⏱ Response Guarantee</div>
                <p style={{ fontSize: '0.82rem', color: '#3b82f6', lineHeight: 1.7 }}>
                  I reply to every genuine message within <strong>24 hours</strong> — often much sooner. No ghosting, no auto-replies.
                </p>
              </div>

              {/* Download Resume Link Button */}
              <a href="/Chirukuri_Manohar_Resume.pdf" download="Chirukuri_Manohar_Resume.pdf"
                 style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", padding: "0.8rem", borderRadius: 12, background: "#18171a", border: "none", color: "#fff", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "0.85rem", fontWeight: 700, textDecoration: "none", transition: "all 0.2s", textAlign: 'center', boxShadow: '0 4px 12px rgba(24,23,26,0.15)' }}
                 onMouseEnter={e => { e.currentTarget.style.background = "#38363d"; }}
                 onMouseLeave={e => { e.currentTarget.style.background = "#18171a"; }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Resume PDF
              </a>

            </div>

          </div>
        </div>
      </section>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.35;} }
      `}</style>
    </div>
  );
}
