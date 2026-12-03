// ──────────────────────────────────────────────────────────────────────────
// TODAY AT THE MIX LAB — public attendee schedule at /schedule (printed QR).
// Guest-facing only: no setup, changeovers, crew or backstage notes here.
// `people` uses names exactly as written in talent.js.
// Never rename `path` once QR codes are printed.
// ──────────────────────────────────────────────────────────────────────────

export default {
  path: '/schedule',
  title: 'Today at The Mix Lab',
  venueName: 'The LAB Miami — Main Campus',
  // Street address shown on this page. Set to null to show the venue name only.
  address: '2750 NW 3rd Ave, Suite 24, Miami, FL 33127',

  mainRoom: {
    title: 'Main Room',
    subtitle: 'Full-day program',
    items: [
      { time: '12:00 PM', title: 'Doors Open + Opening DJ Set', detail: 'Opening set by AmpSpot.' },
      { time: '12:30 PM', title: 'Welcome', detail: 'With Gloria Gyakari & King Iven.' },
      {
        time: '12:35 PM', kind: 'Panel', title: 'Community, Culture & Business Growth',
        people: ['King Iven', 'Ryan Rose', 'DJ Aktive'], moderator: 'Shameka Johnson',
      },
      { time: '1:05 PM', title: 'Fly Guy Gallery Opening + Artist Talk', detail: 'With DJ Fly Guy.' },
      {
        time: '1:25 PM', kind: 'Panel', title: 'Mental Health & Creative Wellbeing',
        people: ['Akos Antwi', 'DJ Fly Guy', 'DJ Millz', 'Francesca Eva Fontenot'], moderator: 'Diagét Miller',
      },
      {
        time: '2:00 PM', kind: 'Panel', title: 'AI & Creative Technology',
        people: ['Chudy Ejiofor', 'Justin “CoolBlaze” Elliott', 'Rachel Johnson Rheams'], moderator: 'Gloria Gyakari',
      },
      { time: '2:40 PM', kind: 'DJ Set', title: 'Featured DJ Set: Francesca Eva Fontenot' },
      { time: '3:30 PM', kind: 'DJ Set', title: 'Featured DJ Set: Farrah Flosscett' },
      { time: '4:20 PM', title: 'Daytime Closing Remarks', detail: 'With Gloria Gyakari & King Iven.' },
      { time: '4:30 PM', title: 'Evening Social Begins' },
      { time: '5:00 PM', kind: 'Conversation', title: 'Social Equity Conversation', detail: 'With Harold Hughes of Divi and NFNTE Capital.' },
      { time: '6:00 PM', title: 'Mix & Mingle' },
      { time: '7:00–8:00 PM', kind: 'DJ Set', title: 'Special Guest DJ Set: Ryan Rose' },
    ],
  },

  workshops: {
    title: 'Behind the Booth',
    subtitle: 'DJ Workshops',
    note: 'Workshop RSVP required. Please arrive 20 minutes before your session for check-in. Sessions start promptly.',
    slots: [
      { time: '12:30–1:15 PM', rooms: [['Room 1', 'DJ Myle'], ['Room 2', 'Domo'], ['Room 3', 'DJ KB']] },
      { time: '1:30–2:15 PM', rooms: [['Room 1', 'Sean Falyon'], ['Room 2', 'Blink Da Link'], ['Room 3', 'Jena Dominique']] },
      { time: '2:30–3:15 PM', rooms: [['Room 1', 'DJ ReRe'], ['Room 2', 'Zap The DJ']] },
    ],
  },

  lounge: {
    title: 'Streaming Lounge',
    time: '12:00–2:30 PM',
    host: 'Hosted by JusJamz',
    lines: ['Record a 10-minute DJ mix.', 'First come, first mix.', 'Just show up — no laptop needed.'],
  },

  explore: [
    { title: 'Fly Guy Gallery', detail: 'Open to explore after the 1:05 PM opening.' },
    { title: 'The Evolution of DJing', detail: 'A photo wall tracing DJ culture through the eras. Scan the QR codes on the wall to go deeper.', link: '/evolution-of-djing', linkLabel: 'View the timeline' },
    { title: 'Hospitality', detail: 'From our hospitality partners Leisure Hydration and Sensori.' },
  ],

  entry: 'Early arrival is encouraged. Entry is first come, first served and subject to venue capacity. Guests will flow in and out throughout the day; an RSVP does not guarantee immediate entry.',
  footer: 'Schedule subject to change.',
};
