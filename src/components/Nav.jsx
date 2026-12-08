import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { color, container, luxe } from '../styles/tokens';

const LINKS = [
  { to: '/#about', label: 'About' },
  { to: '/#photos', label: 'Photos' },
  { to: '/#contact', label: 'Contact' },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkStyle = { ...luxe.nav, padding: '12px 2px', minHeight: '44px', display: 'inline-flex', alignItems: 'center' };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: solid || pathname !== '/' ? 'rgba(26,3,8,0.94)' : 'rgba(26,3,8,0)',
        backdropFilter: solid ? 'blur(10px)' : 'none',
        borderBottom: `1px solid ${solid ? color.line : 'transparent'}`,
        transition: 'background .25s ease, border-color .25s ease',
      }}
    >
      <div style={{ ...container, height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <Link to="/" aria-label="The Mix Lab — home" style={{ display: 'flex', alignItems: 'center', minHeight: '44px', flexShrink: 0 }}>
          <Logo height={26} style={{ height: 'clamp(20px, 5vw, 26px)' }} />
        </Link>

        <nav aria-label="Main" className="ml-nav" style={{ display: 'flex', alignItems: 'center', gap: 'clamp(20px, 4vw, 40px)', minWidth: 0 }}>
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} style={linkStyle}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
