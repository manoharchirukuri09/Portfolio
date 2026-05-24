import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { personal } from '../data/portfolio';

const NAV = [
  { label: 'Home',     path: '/'         },
  { label: 'About',    path: '/about'    },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills',   path: '/skills'   },
  { label: 'Contact',  path: '/contact'  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dlHov,    setDlHov]    = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [loc.pathname]);

  const active = (path) => loc.pathname === path;

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500, height: 68,
      background: scrolled ? 'rgba(244,243,239,0.96)' : 'rgba(244,243,239,0.85)',
      backdropFilter: 'blur(14px)',
      borderBottom: `1px solid ${scrolled ? '#d4d1c8' : 'transparent'}`,
      transition: 'border-color 0.3s, background 0.3s',
      display: 'flex', alignItems: 'center',
      padding: '0 2rem',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: '#18171a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '0.95rem', color: '#fff', letterSpacing: '-0.02em' }}>CM</span>
          </div>
          <div>
            <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.88rem', color: '#18171a', lineHeight: 1.1 }}>Chirukuri Manohar</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.58rem', color: '#a09ca8', letterSpacing: '0.1em' }}>JAVA FULL STACK DEV</div>
          </div>
        </Link>

        {/* Toggle Burger Button */}
        <button className="nav-toggle-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" style={{ display: 'none' }}>
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Desktop Nav links */}
        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }}>
          {NAV.map(n => (
            <Link key={n.path} to={n.path}
              style={{
                padding: '0.45rem 0.85rem', borderRadius: 8, textDecoration: 'none',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '0.86rem', fontWeight: active(n.path) ? 700 : 500,
                color: active(n.path) ? '#18171a' : '#706d78',
                background: active(n.path) ? '#ffffff' : 'transparent',
                boxShadow: active(n.path) ? '0 1px 4px rgba(24,23,26,0.1)' : 'none',
                border: active(n.path) ? '1px solid #e4e2dc' : '1px solid transparent',
                transition: 'all 0.18s',
              }}
              onMouseEnter={e => { if (!active(n.path)) { e.currentTarget.style.color='#18171a'; e.currentTarget.style.background='rgba(255,255,255,0.5)'; }}}
              onMouseLeave={e => { if (!active(n.path)) { e.currentTarget.style.color='#706d78'; e.currentTarget.style.background='transparent'; }}}
            >{n.label}</Link>
          ))}

          <div style={{ width: 1, height: 22, background: '#e4e2dc', margin: '0 0.5rem' }} />

          {/* Resume Download */}
          <a
            href="/Chirukuri_Manohar_Resume.pdf"
            download="Chirukuri_Manohar_Resume.pdf"
            onMouseEnter={() => setDlHov(true)}
            onMouseLeave={() => setDlHov(false)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.45rem 1rem', borderRadius: 8, textDecoration: 'none',
              fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.82rem', fontWeight: 600,
              color: dlHov ? '#18171a' : '#706d78',
              background: dlHov ? '#fff' : 'transparent',
              border: `1px solid ${dlHov ? '#d4d1c8' : 'transparent'}`,
              boxShadow: dlHov ? '0 1px 4px rgba(24,23,26,0.08)' : 'none',
              transition: 'all 0.18s',
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Resume
          </a>

          <div style={{ width: 1, height: 22, background: '#e4e2dc', margin: '0 0.25rem' }} />

          <Link to="/contact" className="btn btn-primary" style={{ fontSize: '0.82rem', padding: '0.48rem 1.1rem' }}>
            Hire Me ↗
          </Link>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="mobile-nav" style={{ display: 'none' }}>
            {NAV.map(n => (
              <Link key={n.path} to={n.path}
                style={{
                  padding: '0.6rem 1rem', borderRadius: 8, textDecoration: 'none',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '0.95rem', fontWeight: active(n.path) ? 700 : 500,
                  color: active(n.path) ? '#18171a' : '#706d78',
                  background: active(n.path) ? '#ffffff' : 'transparent',
                  border: active(n.path) ? '1px solid #e4e2dc' : '1px solid transparent',
                  transition: 'all 0.18s',
                }}
              >{n.label}</Link>
            ))}

            <div style={{ height: 1, background: '#e4e2dc', margin: '0.5rem 0' }} />

            <a
              href="/Chirukuri_Manohar_Resume.pdf"
              download="Chirukuri_Manohar_Resume.pdf"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.6rem 1rem', borderRadius: 8, textDecoration: 'none',
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem', fontWeight: 600,
                color: '#706d78', background: 'transparent'
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </a>

            <Link to="/contact" className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '0.6rem 1.2rem', justifyContent: 'center', marginTop: '0.5rem' }}>
              Hire Me ↗
            </Link>
          </div>
        )}

      </div>
    </nav>
  );
}
}
