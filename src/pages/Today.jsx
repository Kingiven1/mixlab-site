import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { event, today } from '../lib/content';
import { color, font, container, eyebrow, body, small, radius, buttonGhost } from '../styles/tokens';

// Public attendee schedule behind the printed QR codes. Phone-first, one page,
// no tabs. Not the run of show — content lives in content/today.js.

const sectionTitle = { fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', color: color.cream, fontSize: 'clamp(34px, 8vw, 56px)', lineHeight: 0.95, margin: 0 };
const timeStyle = { fontFamily: font.display, fontWeight: 800, textTransform: 'uppercase', color: color.coral, lineHeight: 1, margin: 0, whiteSpace: 'nowrap' };
const itemTitle = { fontFamily: font.display, fontWeight: 700, textTransform: 'uppercase', color: color.cream, fontSize: 'clamp(22px, 5.4vw, 28px)', lineHeight: 1.05, margin: 0 };
const block = { padding: 'clamp(40px, 8vw, 64px) 0', borderTop: `1px solid ${color.line}` };

function SectionHead({ kicker, title, sub }) {
  return (
    <div style={{ marginBottom: '22px' }}>
      {kicker && <p style={{ ...eyebrow, marginBottom: '8px' }}>{kicker}</p>}
      <h2 style={sectionTitle}>{title}</h2>
      {sub && <p style={{ ...body, color: color.cream, marginTop: '8px', fontSize: '17px' }}>{sub}</p>}
    </div>
  );
}

function MainItem({ it }) {
  return (
    <li className="ml-today-row" style={{ padding: '18px 0', borderBottom: `1px solid ${color.line}` }}>
      <p style={{ ...timeStyle, fontSize: 'clamp(24px, 6vw, 30px)' }}>{it.time}</p>
      <div>
        {it.kind && <p style={{ ...eyebrow, fontSize: '12px', marginBottom: '6px', color: color.creamDim }}>{it.kind}</p>}
        <h3 style={itemTitle}>{it.title}</h3>
        {it.detail && <p style={{ ...body, marginTop: '6px' }}>{it.detail}</p>}
        {it.people && (
          <p style={{ ...body, marginTop: '6px' }}>
            {it.people.join(', ')}
            {it.moderator && <><br /><span style={{ color: color.creamDim }}>Moderated by {it.moderator}</span></>}
          </p>
        )}
      </div>
    </li>
  );
}

export default function Today() {
  useEffect(() => { document.title = 'Today at The Mix Lab'; return () => { document.title = 'The Mix Lab — Miami Art Week · Dec 3, 2026'; }; }, []);
  const { mainRoom, workshops, lounge, explore } = today;

  return (
    <>
      <header style={{ background: color.bgDeep, padding: 'clamp(28px, 6vw, 48px) 0 clamp(28px, 6vw, 40px)' }}>
        <div style={container}>
          <Logo height={72} style={{ height: 'clamp(56px, 14vw, 80px)' }} />
          <h1 style={{ ...sectionTitle, fontSize: 'clamp(44px, 12vw, 88px)', marginTop: '20px' }}>
            Today at <span style={{ color: color.coral }}>The Mix Lab</span>
          </h1>
          <p style={{ fontFamily: font.display, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.03em', color: color.cream, fontSize: 'clamp(20px, 5vw, 26px)', lineHeight: 1.15, margin: '16px 0 0' }}>
            {event.dateLabel}<br />
            <span style={{ color: color.coral }}>{today.venueName}</span>
          </p>
          {today.address && <p style={{ ...body, color: color.cream, marginTop: '8px' }}>{today.address}</p>}
          <p style={{ ...small, marginTop: '10px', fontSize: '14px' }}>All times Eastern.</p>
        </div>
      </header>

      <div style={container}>
        {/* MAIN ROOM — the primary timeline */}
        <section aria-labelledby="main-room-h" style={{ ...block, borderTop: 'none' }}>
          <div id="main-room-h"><SectionHead kicker={mainRoom.subtitle} title={mainRoom.title} /></div>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0, borderTop: `1px solid ${color.lineCoral}` }}>
            {mainRoom.items.map((it) => <MainItem key={it.time + it.title} it={it} />)}
          </ol>
        </section>

        {/* WORKSHOPS — parallel sessions by room */}
        <section aria-labelledby="workshops-h" style={block}>
          <div id="workshops-h"><SectionHead kicker={workshops.subtitle} title={workshops.title} /></div>
          <div style={{ display: 'grid', gap: '16px' }}>
            {workshops.slots.map((s) => (
              <div key={s.time} style={{ background: color.surface, border: `1px solid ${color.line}`, borderRadius: radius.md, padding: '18px' }}>
                <p style={{ ...timeStyle, fontSize: 'clamp(26px, 6.6vw, 32px)', marginBottom: '12px' }}>{s.time}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {s.rooms.map(([room, dj]) => (
                    <li key={room} style={{ display: 'grid', gridTemplateColumns: '84px 1fr', alignItems: 'baseline', gap: '12px', padding: '10px 0', borderTop: `1px solid ${color.line}` }}>
                      <span style={{ ...eyebrow, fontSize: '13px' }}>{room}</span>
                      <span style={{ ...itemTitle, fontSize: 'clamp(22px, 5.6vw, 26px)' }}>{dj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ ...body, color: color.cream, marginTop: '18px' }}>{workshops.note}</p>
          {event.workshopUrl && (
            <a href={event.workshopUrl} target="_blank" rel="noopener noreferrer" className="ml-btn ml-ghost" style={{ ...buttonGhost, marginTop: '16px' }}>Workshop RSVP ↗</a>
          )}
        </section>

        {/* STREAMING LOUNGE */}
        <section aria-labelledby="lounge-h" style={block}>
          <div id="lounge-h"><SectionHead kicker={lounge.host} title={lounge.title} /></div>
          <p style={{ ...timeStyle, fontSize: 'clamp(26px, 6.6vw, 32px)' }}>{lounge.time}</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0' }}>
            {lounge.lines.map((l) => <li key={l} style={{ ...body, color: color.cream, fontSize: '17px', padding: '3px 0' }}>{l}</li>)}
          </ul>
        </section>

        {/* EXPLORE */}
        <section aria-labelledby="explore-h" style={block}>
          <div id="explore-h"><SectionHead kicker="Anytime" title="Explore Throughout the Day" /></div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '12px' }}>
            {explore.map((x) => (
              <li key={x.title} style={{ background: color.surface, border: `1px solid ${color.line}`, borderRadius: radius.md, padding: '18px' }}>
                <h3 style={itemTitle}>{x.title}</h3>
                <p style={{ ...body, marginTop: '6px' }}>{x.detail}</p>
                {x.link && <Link to={x.link} style={{ display: 'inline-block', marginTop: '10px', color: color.coral, fontWeight: 600, textDecoration: 'none' }}>{x.linkLabel} →</Link>}
              </li>
            ))}
          </ul>
        </section>

        {/* ENTRY */}
        <section aria-labelledby="entry-h" style={block}>
          <div id="entry-h"><SectionHead kicker="Good to know" title="Entry" /></div>
          <p style={{ ...body, color: color.cream, fontSize: '17px' }}>{today.entry}</p>
        </section>

        <p style={{ ...small, fontSize: '14px', textAlign: 'center', padding: '8px 0 40px' }}>{today.footer}</p>
      </div>
    </>
  );
}
