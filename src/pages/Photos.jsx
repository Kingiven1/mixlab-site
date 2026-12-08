import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MiamiGallery from '../components/MiamiGallery';
import { color, luxe } from '../styles/tokens';

// /photos — the full Miami Debut album (images served by Pixieset).
export default function Photos() {
  useEffect(() => {
    const prev = document.title;
    document.title = 'The Miami Debut — Photos | The Mix Lab';
    return () => { document.title = prev; };
  }, []);

  const gutter = 'clamp(20px, 5vw, 40px)';
  return (
    <section aria-labelledby="photos-page-h" style={{ background: color.bgDeep, padding: 'clamp(56px, 9vw, 104px) 0 clamp(80px, 11vw, 128px)' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: `0 ${gutter}`, textAlign: 'center', boxSizing: 'border-box' }}>
        <p style={{ ...luxe.label, marginBottom: '22px' }}>Photos</p>
        <h1 id="photos-page-h" style={{ ...luxe.label, color: color.cream, fontSize: 'clamp(22px, 2.6vw, 30px)', letterSpacing: '0.24em', lineHeight: 1.3 }}>The Miami Debut</h1>
        <p style={{ ...luxe.body, margin: '22px auto 0', maxWidth: '580px' }}>A look inside our first gathering—DJs, creativity, culture and community.</p>
      </div>
      <div style={{ maxWidth: '1200px', margin: 'clamp(40px, 6vw, 64px) auto 0', padding: `0 ${gutter}`, boxSizing: 'border-box' }}>
        <MiamiGallery />
      </div>
      <p style={{ textAlign: 'center', marginTop: 'clamp(40px, 6vw, 56px)' }}>
        <Link to="/" style={{ ...luxe.nav, fontSize: '11px', color: color.creamSoft }}>← Back to The Mix Lab</Link>
      </p>
    </section>
  );
}
