import { Link } from 'react-router-dom';
import Logo from './Logo';
import { event } from '../lib/content';
import { color, container, luxe } from '../styles/tokens';

export default function Footer() {
  const linkStyle = { ...luxe.nav, fontSize: '11px', color: color.creamSoft, minHeight: '44px', display: 'inline-flex', alignItems: 'center' };
  const small = { ...luxe.body, fontSize: '12px', color: color.creamDim, letterSpacing: '0.04em' };
  return (
    <footer id="site-footer" style={{ background: color.bgDeep, borderTop: `1px solid ${color.line}`, padding: '72px 0 40px' }}>
      <div style={container}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', textAlign: 'center' }}>
          <div>
            <Logo height={30} style={{ margin: '0 auto' }} />
          </div>

          <nav aria-label="Footer" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 32px' }}>
            <Link to="/#about" style={linkStyle}>About</Link>
            <Link to="/#photos" style={linkStyle}>Photos</Link>
            <Link to="/#contact" style={linkStyle}>Contact</Link>
            <a href={`mailto:${event.contactEmail}`} style={{ ...linkStyle, textTransform: "none", letterSpacing: "0.08em", fontSize: "13px" }}>{event.contactEmail}</a>
            <a href={event.instagram} target="_blank" rel="noopener noreferrer" style={linkStyle}>Instagram · @globallynk</a>
          </nav>
        </div>

        <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: `1px solid ${color.line}`, display: 'flex', flexWrap: 'wrap', gap: '8px 24px', justifyContent: 'center', textAlign: 'center' }}>
          <p style={small}>Not affiliated with Art Basel.</p>
          <p style={small}>
            © 2026 GlobalLYNK ·{' '}
            <a href={event.privacyUrl} style={{ color: color.creamSoft }}>Privacy</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
