import { useEffect } from 'react';
import Logo from '../components/Logo';
import { event, sponsors, asset } from '../lib/content';
import { color, luxe } from '../styles/tokens';

// The ongoing Mix Lab homepage: hero, mission, Miami recap, contact.
// One rhythm throughout: centered text, one heading style, one body style,
// photos edge to edge (full frames, never cropped), one coral block.
// The old Miami event pages are kept in the repo but no longer routed
// (old URLs redirect to #miami — see vercel.json and App.jsx).

export const SITE_TITLE = 'The Mix Lab | Music, Art & DJ Culture';

// Finished Miami album lives on Pixieset (browsing + downloads happen there).
const GALLERY_URL = 'https://kingiven.pixieset.com/themixlabmiamidebut/';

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

// ── Shared rhythm (luxe type: smaller, lighter, more air) ──────────────────
const gutter = 'clamp(24px, 6vw, 48px)';
const wrap = { width: '100%', maxWidth: '720px', margin: '0 auto', padding: `0 ${gutter}`, boxSizing: 'border-box', textAlign: 'center' };
const space = 'clamp(96px, 13vw, 168px)';
const kicker = { ...luxe.label, marginBottom: '22px' };
const lead = { ...luxe.body, margin: '26px auto 0', maxWidth: '580px' };
const fullImg = { width: '100%', height: 'auto', display: 'block' };
const btnSolid = { ...luxe.button, background: color.coral, borderColor: color.coral, color: color.bgDeep };
const btnLine = { ...luxe.button, background: 'transparent', borderColor: 'rgba(255,242,219,0.5)', color: color.cream };

function Heading({ id, plain, accent, onCoral }) {
  return (
    <h2 id={id} style={{ ...luxe.heading, color: onCoral ? color.bgDeep : color.cream }}>
      {plain} <span style={{ color: onCoral ? color.cream : color.coral }}>{accent}</span>
    </h2>
  );
}

export default function Home() {
  useEffect(() => { document.title = SITE_TITLE; }, []);
  return (
    <>
      {/* 1 ── HERO */}
      <section style={{ background: color.bgDeep, marginTop: '-72px', paddingTop: '72px' }}>
        <div style={{ ...wrap, maxWidth: '820px', padding: `clamp(64px, 10vw, 128px) ${gutter} clamp(64px, 9vw, 112px)` }}>
          <Logo height={96} style={{ height: 'clamp(60px, 8vw, 96px)', maxWidth: '100%', margin: '0 auto' }} />
          <h1 className="ml-rise" style={{ ...luxe.heading, fontSize: 'clamp(36px, 5vw, 62px)', lineHeight: 1.1, marginTop: 'clamp(40px, 5vw, 56px)' }}>
            Step inside <span style={{ color: color.coral }}>the art of DJing.</span>
          </h1>
          <p className="ml-rise ml-rise-2" style={lead}>
            Hands-on experiences bringing people together through music, art, technology and DJ culture.
          </p>
          <a href="#contact" className="ml-btn ml-rise ml-rise-3" style={{ ...btnSolid, marginTop: '40px' }}>Get in Touch</a>
        </div>
        <img src={asset('/img/home/hero-hands-on-dj-workshop.webp')} width="1800" height="1282"
          alt="A hands-on DJ workshop at The Mix Lab" style={fullImg} />
      </section>

      {/* 2 ── MISSION */}
      <section id="about" aria-labelledby="about-h" style={{ padding: `${space} 0`, background: color.bg }}>
        <div style={wrap}>
          <p style={kicker}>About</p>
          <Heading id="about-h" plain="Where DJ culture" accent="opens its doors." />
          <p style={lead}>
            The Mix Lab brings DJs, creatives and curious music lovers into the same room to learn, share and connect.
            Through hands-on DJ experiences, honest conversations, art and live music, we open the doors to DJ culture and the people shaping it.
          </p>
        </div>
      </section>

      {/* 3 ── A LOOK INSIDE (Miami recap — old event URLs land here) */}
      <section id="miami" aria-labelledby="miami-h" style={{ paddingTop: space, background: color.bgDeep }}>
        <div style={wrap}>
          <p style={kicker}>A look inside</p>
          <Heading id="miami-h" plain="Miami was" accent="the beginning." />
          <p style={lead}>
            Our debut during Miami Art Week brought together hands-on DJ workshops, conversations, art and live DJ sets.
            Thank you to the artists, instructors, partners and guests who helped bring the room to life.
          </p>
        </div>
        <div className="ml-photo-strip" style={{ marginTop: 'clamp(56px, 7vw, 88px)' }}>
          {RECAP_PHOTOS.map((p) => (
            <img key={p.src} src={asset(p.src)} width={p.w} height={p.h} alt={p.alt} loading="lazy" style={fullImg} />
          ))}
        </div>
        {/* PHOTOS — the full Pixieset album embedded right here (browsing + downloads
            run inside Pixieset's frame). Nav: Photos. */}
        <div id="photos" role="region" aria-labelledby="photos-h" style={{ paddingTop: 'clamp(72px, 10vw, 120px)' }}>
          <div style={wrap}>
            <p style={kicker}>Photos</p>
            <h2 id="photos-h" style={{ ...luxe.label, color: color.cream, fontSize: 'clamp(20px, 2.2vw, 26px)', letterSpacing: '0.24em', lineHeight: 1.3 }}>The Miami Debut</h2>
            <p style={{ ...lead, marginTop: '20px' }}>A look inside our first gathering—DJs, creativity, culture and community.</p>
          </div>
          <div style={{ maxWidth: '1280px', margin: 'clamp(36px, 5vw, 56px) auto 0', padding: `0 ${gutter}`, boxSizing: 'border-box' }}>
            <iframe src={GALLERY_URL} title="The Mix Lab — Miami Debut photo gallery" loading="lazy" allow="fullscreen" allowFullScreen
              className="ml-gallery-frame" style={{ display: 'block', width: '100%', border: 0, background: color.bgDeep }} />
          </div>
          <p style={{ ...luxe.body, fontSize: '13px', textAlign: 'center', marginTop: '18px', padding: `0 ${gutter}` }}>
            Trouble viewing? <a href={GALLERY_URL} target="_blank" rel="noopener noreferrer" style={{ color: color.coral }}>Open the full gallery</a>
          </p>
        </div>

        <div style={{ ...wrap, maxWidth: '1100px', padding: `clamp(64px, 9vw, 104px) ${gutter}` }}>
          <p style={{ ...luxe.label, color: color.creamDim, fontSize: '11px', marginBottom: '32px' }}>Miami debut collaborators</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'clamp(28px, 4.5vw, 56px)' }}>
            {COLLABORATORS.map((c) => (
              <li key={c.name} style={{ padding: c.name === 'AlphaTheta' ? '6px 12px' : 0 }}>
                <img src={asset(c.logo)} alt={c.name} loading="lazy" style={{ height: `${c.h}px`, width: 'auto', display: 'block' }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 ── CONTACT — the one full coral block */}
      <section id="contact" aria-labelledby="contact-h" style={{ padding: `${space} 0`, background: color.coral }}>
        <div style={wrap}>
          <p style={{ ...kicker, color: color.bgDeep }}>Contact</p>
          <Heading id="contact-h" plain="Let’s build" accent="the next room." onCoral />
          <p style={{ ...lead, color: color.bgDeep, fontWeight: 400 }}>Want to host, partner or bring The Mix Lab to your city? Get in touch.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px', marginTop: '40px' }}>
            <a href={`mailto:${event.contactEmail}`} className="ml-btn" style={{ ...luxe.button, background: color.bgDeep, borderColor: color.bgDeep, color: color.cream }}>Contact The Mix Lab</a>
            <a href={event.instagram} target="_blank" rel="noopener noreferrer" className="ml-btn" style={{ ...luxe.button, background: 'transparent', borderColor: color.bgDeep, color: color.bgDeep }}>Instagram</a>
          </div>
        </div>
      </section>
    </>
  );
}
