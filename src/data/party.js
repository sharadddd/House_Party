/**
 * ============================================================================
 * OFFBEAT — SINGLE EDITABLE PARTY DATA FILE
 * ============================================================================
 * Edit any field below and save. No component edits required.
 *
 * Tips:
 * - Set `eventDateISO` to "YYYY-MM-DD" (e.g. "2026-12-19") for a days-only IST
 *   countdown until exact start timings are finalized.
 * - Add a start time (e.g. "2026-12-19T20:00:00+05:30") to show Hours/Mins/Secs.
 * - Direct pass booking uses Instagram DM (`rsvp.instagramDmUrl`) and profile
 *   fallback (`rsvp.instagramUrl`) without storing any personal data.
 */

export const PARTY_DATA = {
  clubName: 'Offbeat',
  temperatureBadge: 'OB',
  tagline: 'Cold outside. Legendary inside.',
  seasonLabel: 'Enchanted Winter Night · Private Winter Gathering',
  hosts: 'Sharad & Adarsh',

  // Use date-only ("2026-12-19") for a days-only IST countdown.
  // Switch to full ISO with time (e.g. "2026-12-19T20:00:00+05:30") once start time is finalized.
  eventDateISO: '2026-12-19',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST (Asia/Kolkata)',

  dateDisplay: 'Saturday, 19 December 2026',
  dateShort: 'Sat, 19 Dec 2026',
  timeDisplay: 'Timings to be announced',
  isDateConfirmed: true,

  location: {
    area: 'Noida, Uttar Pradesh',
    privacyNote: 'Exact address shared privately upon pass confirmation',
  },

  invitation: {
    eyebrow: 'By Private Invitation',
    greeting: 'Dear Guest,',
    headline: 'A Winter Night Reserved for the Few',
    body: [
      'As the December chill settles over Noida, Sharad & Adarsh invite you behind closed doors for an evening of warm candlelight, festive cheer, and unhurried celebration.',
      'Step out of the winter air and into Offbeat — where midnight glamour meets bespoke pours, midnight plates, and electric winter company.',
    ],
    signatureLabel: 'Warmly hosted by',
    signatureNames: 'Sharad & Adarsh',
  },

  entry: {
    status: 'Passes via Instagram DM',
    note: 'Message @its.justoffbeat to reserve your spot.',
  },

  schedule: {
    status: 'Timings to be announced',
    note: 'Curated evening timings will be announced before doors open.',
    // Populate items later when ready, e.g.:
    // items: [{ time: '8:00 PM', title: 'Doors & Warm Welcomes', detail: '...' }]
    items: [],
  },

  dressCode: {
    title: 'Midnight Glam',
    subtitle: 'Dress for candlelit winter luxury. Choose any mood below or blend your own:',
    themes: [
      {
        id: 'old-money-winter',
        name: 'Old Money Winter',
        accent: 'gold',
        items: ['Blazers', 'Turtlenecks', 'Satin', 'Neutrals'],
      },
      {
        id: 'y2k-sparkle',
        name: 'Y2K Sparkle',
        accent: 'silver',
        items: ['Sequins', 'Metallics', 'Silver accents'],
      },
      {
        id: 'streetwear-luxe',
        name: 'Streetwear Luxe',
        accent: 'emerald',
        items: ['Oversized jackets', 'Cargos', 'Clean sneakers'],
      },
      {
        id: 'festive-jewel-tones',
        name: 'Festive Jewel Tones',
        accent: 'burgundy',
        items: ['Emerald', 'Burgundy', 'Navy', 'Gold'],
      },
    ],
  },

  foodAndDrinks: {
    foodNote: 'Veg & Non-Veg selections',
    food: [
      'Pizza',
      'Sliders',
      'Momos',
      'Paneer Tikka',
      'Chicken Tikka',
      'Lucknowi Kebabs',
      'Biryani',
      'Loaded Fries',
      'Pasta',
      'Brownies',
      'Plum Cake',
    ],
    nonAlcoholic: [
      'Virgin Mojito',
      'Blue Lagoon',
      'Cold Coffee',
      'Hot Chocolate',
      'Soft Drinks',
    ],
    alcoholic: {
      ageNotice: '21+ only',
      items: ['Beer', 'Wine', 'Whisky', 'Vodka Cocktails'],
    },
    responsibleNote: "Drink responsibly. Don't drink and drive.",
  },

  rsvp: {
    instagramDmUrl: 'https://ig.me/m/its.justoffbeat',
    instagramUrl: 'https://www.instagram.com/its.justoffbeat/',
    ctaLabel: 'Book on Instagram',
    scrollCtaLabel: 'Book Your Pass',
    instruction: 'DM us on Instagram to book your pass.',
    helperText: 'Limited private entry for Saturday, 19 December 2026 in Noida.',
  },

  contact: {
    heading: 'Contact',
    note: 'For updates or any query, contact us.',
    phoneDisplay: '+91 86878 86956',
    phoneTel: 'tel:+918687886956',
    whatsappUrl: 'https://wa.me/918687886956',
    whatsappLabel: 'WhatsApp us',
  },

  houseRules: {
    heading: 'House Rules',
    agreementNote: 'By booking a pass, you agree to these rules.',
    items: [
      'Entry only with a confirmed pass. Passes are not transferable.',
      'Alcohol is for guests 21 and above only. Carry a valid photo ID.',
      "Drink responsibly. Don't drink and drive.",
      'No drugs, smoking indoors or illegal substances. Zero tolerance.',
      '3 Patti and other games are for points only. No money games.',
      'Respect everyone. No harassment, fights or abusive behaviour.',
      "Photos and videos only with people's consent.",
      'Take care of the venue. Damage must be paid for by the guest responsible.',
      'The exact address is shared privately after your pass is confirmed.',
      'The hosts can refuse or end entry for anyone breaking the rules, without refund.',
      'Pass refunds: [not available / policy to be added]',
    ],
  },

  social: {
    instagramUrl: 'https://www.instagram.com/its.justoffbeat/',
    instagramHandle: '@its.justoffbeat',
  },
};
