// ──────────────────────────────────────────────────────────────────────────
// INTERNAL — UNPUBLISHED GALLERY TEMPLATE (prepared for later, not live)
//
// Nothing imports this file, so it is not in the site build: no route, no nav
// link, no indexing. Do NOT upload the full event album yet.
//
// To turn it on later (only once approved):
//   1. Put web-sized photos in /public/img/gallery/<album>/ and list them in
//      PHOTOS below (or move the list to /content). Keep original proportions.
//   2. Add a route in src/App.jsx, e.g.
//        <Route path="/photos" element={<GalleryTemplate />} />
//   3. Decide on nav/links and remove the noindex meta below if it should be found.
// ──────────────────────────────────────────────────────────────────────────
import { useEffect, useState, useCallback } from 'react';
import { asset } from '../lib/content';
import { color, font, container, eyebrow, body, radius, buttonGhost } from '../styles/tokens';

const PHOTOS = [
  // { src: '/img/gallery/miami/001.webp', full: '/img/gallery/miami/full/001.jpg', w: 1400, h: 996, alt: 'Describe the photo' },
];

export default function GalleryTemplate({ title = 'Photos', photos = PHOTOS }) {
  const [open, setOpen] = useState(null); // index of the photo in the lightbox

  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots'; m.content = 'noindex, nofollow';
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, step]);

  const current = open !== null ? photos[open] : null;
  const fileName = (p) => (p.full || p.src).split('/').pop();

  return (
    <section style={{ padding: 'clamp(48px, 8vw, 96px) 0' }}>
      <div style={container}>
        <p style={{ ...eyebrow, marginBottom: '12px' }}>Gallery</p>
        <h1 style={{ fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', color: color.cream, fontSize: 'clamp(40px, 7vw, 72px)', lineHeight: 0.95, margin: 0 }}>{title}</h1>
        {!photos.length && <p style={{ ...body, marginTop: '16px' }}>No photos yet.</p>}

        {/* Responsive grid: full frames, never cropped */}
        <ul style={{ listStyle: 'none', padding: 0, margin: '32px 0 0', display: 'grid', gap: '14px', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', alignItems: 'start' }}>
          {photos.map((p, i) => (
            <li key={p.src}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`}
                style={{ padding: 0, border: 0, background: 'none', cursor: 'zoom-in', display: 'block', width: '100%' }}>
                <img src={asset(p.src)} width={p.w} height={p.h} alt={p.alt} loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block', borderRadius: radius.sm }} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Lightbox with individual download */}
      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.alt} onClick={() => setOpen(null)}
          style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(14,2,5,0.96)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <img src={asset(current.full || current.src)} alt={current.alt} onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '100%', maxHeight: 'calc(100vh - 120px)', width: 'auto', height: 'auto', objectFit: 'contain' }} />
          <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '16px', justifyContent: 'center' }}>
            <button type="button" className="ml-btn" style={buttonGhost} onClick={() => step(-1)} aria-label="Previous photo">←</button>
            <a className="ml-btn" style={buttonGhost} href={asset(current.full || current.src)} download={fileName(current)}>Download</a>
            <button type="button" className="ml-btn" style={buttonGhost} onClick={() => step(1)} aria-label="Next photo">→</button>
            <button type="button" className="ml-btn" style={buttonGhost} onClick={() => setOpen(null)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}
