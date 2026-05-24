import { Link } from 'react-router-dom';
import { personal } from '../data/portfolio';

export default function Footer() {
  return (
    <footer style={{ background: '#18171a', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 2rem 2rem' }}>
        <div className="footer-grid" style={{ marginBottom: '2.5rem' }}>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.3rem', color: '#fff', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
              Chirukuri Manohar
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#706d78', letterSpacing: '0.1em', marginBottom: '1rem' }}>
              JAVA FULL STACK DEVELOPER
            </div>
            <p style={{ fontSize: '0.85rem', color: '#706d78', lineHeight: 1.7, maxWidth: 300, fontWeight: 300 }}>
              Open to full-time engineering roles. Building clean, scalable Java full-stack applications.
            </p>
          </div>

          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#706d78', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1rem' }}>Pages</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[['Home','/'],['About','/about'],['Projects','/projects'],['Skills','/skills'],['Contact','/contact']].map(([l,p]) => (
                <Link key={p} to={p} style={{ fontSize: '0.85rem', color: '#a09ca8', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color='#fff'}
                  onMouseLeave={e => e.currentTarget.style.color='#a09ca8'}>{l}</Link>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', color: '#706d78', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1rem' }}>Connect</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[['GitHub ↗', personal.github],['LinkedIn ↗', personal.linkedin],[personal.email, `mailto:${personal.email}`]].map(([l,h]) => (
                <a key={h} href={h} target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem', color: '#a09ca8', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color='#fff'}
                  onMouseLeave={e => e.currentTarget.style.color='#a09ca8'}>{l}</a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#38363d' }}>
            © {new Date().getFullYear()} Chirukuri Manohar. All rights reserved.
          </span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#38363d' }}>
            Tamil Nadu, India
          </span>
        </div>
      </div>
    </footer>
  );
}
