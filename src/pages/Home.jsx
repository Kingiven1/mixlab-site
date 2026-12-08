import { useEffect } from 'react';
import Logo from '../components/Logo';
import { event, sponsors, asset } from '../lib/content';
import { color, font, container, eyebrow, body, bodyLg, buttonPrimary, buttonGhost, radius } from '../styles/tokens';

// The ongoing Mix Lab homepage: hero, mission, Miami recap, contact.
// The old Miami event pages are kept in the repo but no longer routed
// (old URLs redirect to #miami — see vercel.json and App.jsx).

export const SITE_TITLE = 'The Mix Lab | Music, Art & DJ Culture';

const RECAP_PHOTOS = [
  { src: '/img/home/community-conversation.webp', w: 1400, h: 1012, alt: 'Guests in conversation at The Mix Lab during Miami Art Week' },
  { src: '/img/home/fly-guy-bpm-gallery.webp', w: 1400, h: 995, alt: 'Fly Guy art gallery at The Mix Lab in Miami' },
  { src: '/img/home/featured-dj-set.webp', w: 1400, h: 996, alt: 'A featured DJ set at The Mix Lab in Miami' },
];

// Confirmed logos already approved for the Miami event — credit only, not ongoing sponsorship.
const COLLABORATORS = [
  ...sponsors.presenters.map((p) => ({ name: p.name, logo: p.logo, h: p.name === 'AmpSpot' ? 22 : 40 })),
  ...sponsors.partnerGroups.flatMap((g) => g.partners).map((p) => ({ name: p.name, logo: p.logo, h: p.name === 'AlphaTheta' ? 46 : Math.min(p.logoHeight, 40) })),
];

const block = { padding: 'clamp(56px, 9vw, 96px) 0' };
const heading = { fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', color: color.cream, lineHeight: 0.95, margin: 0, fontSize: 'clamp(38px, 7vw, 72px)' };

export default function Home() {
  useEffect(() => { document.title = SITE_TITLE; }, []);
  return (
    <>
      {/* 1 ── HERO */}
      <section style={{ background: color.bgDeep, marginTop: '-72px', paddingTop: '72px' }}>
        <div style={{ ...container, paddingTop: 'clamp(32px, 6vw, 72px)', paddingBottom: 'clamp(48px, 7vw, 88px)' }} className="ml-split">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <Logo height={200} style={{ height: 'clamp(120px, 20vw, 200px)', maxWidth: '100%' }} />
            <h1 className="ml-rise" style={{ ...heading, fontSize: 'clamp(44px, 7vw, 88px)', marginTop: 'clamp(24px, 3vw, 36px)' }}>
              Step inside <span style={{ color: color.coral }}>the art of DJing.</span>
            </h1>
            <p className="ml-rise ml-rise-2" style={{ ...bodyLg, marginTop: '18px', maxWidth: '520px' }}>
              Hands-on experiences bringing people together through music, art, technology and DJ culture.
            </p>
            <a href="#contact" className="ml-btn ml-rise ml-rise-3" style={{ ...buttonPrimary, marginTop: '28px' }}>Get in Touch</a>
          </div>
          <img src={asset('/img/home/hero-hands-on-dj-workshop.webp')} width="1800" height="1282"
            alt="A hands-on DJ workshop at The Mix Lab"
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: radius.md }} />
        </div>
      </section>

      {/* 2 ── MISSION */}
      <section id="about" aria-labelledby="about-h" style={{ ...block, background: color.surface }}>
        <div style={{ ...container, maxWidth: '900px' }}>
          <h2 id="about-h" style={{ ...eyebrow, marginBottom: '18px' }}>About The Mix Lab</h2>
          <p style={{ ...bodyLg, fontSize: 'clamp(20px, 2.2vw, 26px)', lineHeight: 1.5 }}>
            The Mix Lab brings DJs, creatives and curious music lovers into the same room to learn, share and connect.
            Through hands-on DJ experiences, honest conversations, art and live music, we open the doors to DJ culture and the people shaping it.
          </p>
        </div>
      </section>

      {/* 3 ── A LOOK INSIDE (Miami recap — old event URLs land here) */}
      <section id="miami" aria-labelledby="miami-h" style={block}>
        <div style={container}>
          <p style={{ ...eyebrow, marginBottom: '14px' }}>A look inside</p>
          <h2 id="miami-h" style={heading}>Miami was <span style={{ color: color.coral }}>the beginning.</span></h2>
          <p style={{ ...body, fontSize: '17px', marginTop: '18px', maxWidth: '680px' }}>
            Our debut during Miami Art Week brought together hands-on DJ workshops, conversations, art and live DJ sets.
            Thank you to the artists, instructors, partners and guests who helped bring the room to life.
          </p>
          <div className="ml-photo-row" style={{ marginTop: 'clamp(28px, 4vw, 44px)' }}>
            {RECAP_PHOTOS.map((p) => (
              <img key={p.src} src={asset(p.src)} width={p.w} height={p.h} alt={p.alt} loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: radius.md }} />
            ))}
          </div>

          <div style={{ marginTop: 'clamp(36px, 5vw, 56px)', paddingTop: '24px', borderTop: `1px solid ${color.line}` }}>
            <p style={{ ...eyebrow, color: color.creamDim, fontSize: '12px', marginBottom: '18px' }}>Miami debut collaborators</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'clamp(22px, 4vw, 44px)' }}>
              {COLLABORATORS.map((c) => (
                <li key={c.name} style={{ padding: c.name === 'AlphaTheta' ? '6px 12px' : 0 }}>
                  <img src={asset(c.logo)} alt={c.name} loading="lazy" style={{ height: `${c.h}px`, width: 'auto', display: 'block' }} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4 ── CONTACT */}
      <section id="contact" aria-labelledby="contact-h" style={{ ...block, background: color.bgDeep }}>
        <div style={{ ...container, maxWidth: '900px' }}>
          <h2 id="contact-h" style={heading}>Let’s build <span style={{ color: color.coral }}>the next room.</span></h2>
          <p style={{ ...bodyLg, marginTop: '18px' }}>Want to host, partner or bring The Mix Lab to your city? Get in touch.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '28px' }}>
            <a href={`mailto:${event.contactEmail}`} className="ml-btn" style={buttonPrimary}>Contact The Mix Lab</a>
            <a href={event.instagram} target="_blank" rel="noopener noreferrer" className="ml-btn ml-ghost" style={buttonGhost}>Instagram ↗</a>
          </div>
        </div>
      </section>
    </>
  );
}
