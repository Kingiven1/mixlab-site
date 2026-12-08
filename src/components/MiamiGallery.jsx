import { useCallback, useEffect, useRef, useState } from 'react';
import gallery from '../../content/gallery.js';
import { color, luxe } from '../styles/tokens';

// Miami Debut photos on the site itself, served from Pixieset's image CDN.
// Grid shows full frames (no cropping) in columns; tap opens a lightbox with
// swipe / arrow keys. Downloads happen in the Pixieset album (their CDN does
// not allow direct downloads from another site).

const STEP = 24;
const src = (key, size) => `${gallery.cdn}${key}-${size}.jpg`;
export const photoSrc = src;
// Homepage feature: first album photo unless content/gallery.js sets featuredIndex.
export const featured = gallery.photos[gallery.featuredIndex ?? 0];

export default function MiamiGallery() {
  const photos = gallery.photos;
  const [shown, setShown] = useState(STEP);
  const [open, setOpen] = useState(null);
  const [loaded, setLoaded] = useState(0);
  const [failed, setFailed] = useState(0);
  const touch = useRef(null);

  const go = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Warm the neighbours so swiping feels instant.
    [1, -1].forEach((d) => { const n = photos[(open + d + photos.length) % photos.length]; const im = new Image(); im.src = src(n[0], 'xxlarge'); });
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, go, photos]);

  // If Pixieset stops serving these images, fall back to the album link only.
  const broken = failed >= 4 && loaded === 0;

  const linkBtn = { ...luxe.button, background: 'transparent', borderColor: 'rgba(255,242,219,0.5)', color: color.cream };
  const solidBtn = { ...luxe.button, background: color.coral, borderColor: color.coral, color: color.bgDeep };

  if (broken) {
    return (
      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <a href={gallery.albumUrl} target="_blank" rel="noopener noreferrer" className="ml-btn" style={solidBtn}>View &amp; Download Photos</a>
      </div>
    );
  }

  const cur = open !== null ? photos[open] : null;

  return (
    <>
      <ul className="ml-masonry" aria-label="Miami Debut photos">
        {photos.slice(0, shown).map(([key, w, h], i) => (
          <li key={key}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${photos.length}`} className="ml-masonry-btn">
              <img
                src={src(key, 'large')}
                srcSet={`${src(key, 'large')} 640w, ${src(key, 'xlarge')} 1024w`}
                sizes="(min-width: 1100px) 360px, (min-width: 700px) 33vw, 50vw"
                width={w} height={h} loading={i < 8 ? 'eager' : 'lazy'} decoding="async"
                alt={`The Mix Lab Miami Debut — photo ${i + 1}`}
                onLoad={() => setLoaded((n) => n + 1)} onError={() => setFailed((n) => n + 1)}
              />
            </button>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px', marginTop: 'clamp(32px, 5vw, 48px)', padding: '0 20px' }}>
        {shown < photos.length && (
          <button type="button" className="ml-btn" style={linkBtn} onClick={() => setShown((n) => Math.min(n + STEP, photos.length))}>
            Show more ({photos.length - shown})
          </button>
        )}
        <a href={gallery.albumUrl} target="_blank" rel="noopener noreferrer" className="ml-btn" style={solidBtn}>Download Photos</a>
      </div>

      {cur && (
        <div
          role="dialog" aria-modal="true" aria-label={`Photo ${open + 1} of ${photos.length}`}
          onClick={() => setOpen(null)}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}
          style={{ position: 'fixed', inset: 0, zIndex: 300, background: '#120206', display: 'flex', flexDirection: 'column' }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', gap: '12px' }}>
            <span style={{ ...luxe.label, color: color.creamSoft, fontSize: '11px' }}>{open + 1} / {photos.length}</span>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <a href={gallery.albumUrl} target="_blank" rel="noopener noreferrer" style={{ ...luxe.nav, fontSize: '11px', color: color.coral, padding: '10px 4px' }}>Download</a>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="ml-lb-btn">✕</button>
            </div>
          </div>
          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 clamp(8px, 6vw, 88px) 20px', position: 'relative' }}>
            <img
              key={cur[0]} src={src(cur[0], 'xxlarge')} alt={`The Mix Lab Miami Debut — photo ${open + 1}`}
              onClick={(e) => e.stopPropagation()}
              style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto', objectFit: 'contain', display: 'block' }}
            />
            <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1); }} className="ml-lb-btn ml-lb-prev">‹</button>
            <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1); }} className="ml-lb-btn ml-lb-next">›</button>
          </div>
        </div>
      )}
    </>
  );
}
