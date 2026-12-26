// The facts of the example site. When you turn the starter into your own project, this file and the
// seed are where the example content lives.
//
// Canal Corner is a made-up bicycle repair service at a college. Every fact here comes from the
// course's Canal Corner fact sheet, so the site, the lessons and the exercises all tell the same story.
//
// The seed (src/seed/seed.ts) copies these facts into the database ONCE per database: after its first
// complete run it notes in the database that the example was added, and every later run, on each
// deploy too, adds nothing. From then on the records live in the database, editors change them in
// /admin, and this file is no longer read for them. Nothing you delete or change in /admin comes back
// after a deploy.
//
// To replace the example with your own content:
// - before your first deploy: change the facts here and the page texts in src/seed/seed.ts;
// - after it: edit the records in /admin (changing this file then changes nothing on the site);
// - to start from an empty site instead, set ADD_EXAMPLE_CONTENT to false in src/seed/seed.ts before
//   your first deploy; after it, delete the example records in /admin (they do not come back).
//
// `as const` makes every value here fixed: TypeScript then knows, for example, that the clinic's day is
// exactly 'Saturday', not just "some text", and warns about a typo anywhere it is used.

// The site's name: in the header, the footer and every browser tab ("<Page> · Canal Corner", from
// SITE_TITLE below). Change it here, once.
export const SITE_NAME = 'Canal Corner'

// The browser tab's title. The home page shows the name alone; every other page gives only its own part
// (such as "Repair clinic") and Next.js adds " · " and the name after it, so a tab or a bookmark says both
// what the page is and which site it belongs to. Used by src/app/(site)/layout.tsx.
export const SITE_TITLE = { default: SITE_NAME, template: `%s · ${SITE_NAME}` }

export const CAMPUS_CYCLE = {
  // The place, the e-mail address and the pricing rule (below) go into the Site facts global
  // (src/globals/SiteFacts.ts): every page that shows them reads them from there.
  place: 'The kickoff house,Cornerkaai 11',
  email: 'hello@canalcorner.example',
  pricingRule: 'Tools, a tutor and standard parts are included. Bring your own parts and pay EUR 5 less per bicycle.',
  // The clinic is NOT in the seed: you add it yourself in /admin (a later exercise in the course asks
  // you to add it), with its time slots. These are the agreed facts for it: Saturday 15:00 to 17:00,
  // four 30-minute slots, two bicycles per slot.
  // Nothing reads these; they are here so you type the same values in /admin.
  clinicDefaults: {
    day: 'Saturday',
    startTime: '15:00',
    endTime: '17:00',
    slotMinutes: 30,
    placesPerSlot: 2,
    slotTimes: ['15:00', '15:30', '16:00', '16:30'],
  },
} as const

// Shown on the booking form, in the booking confirmation and on the privacy page. One copy here, so
// the three places can never say it differently. (The browser checks keep their own copy on purpose,
// in tests/e2e/helpers.ts, so a change here shows up there.)
export const MADE_UP_DATA_NOTICE = 'This is a practice project: use made-up details; no one will contact you.'

// What the booking confirmation page shows after a booking was saved.
export const BOOKING_CONFIRMATION = `Your booking is saved. ${MADE_UP_DATA_NOTICE}`


// Each pitch's picture, chosen by its format (the "Pitch format" field in /admin): the file name of a
// photo in the media library, without ".jpg". The pitch list and each pitch's page both read it here,
// so they always show the same photo. A pitch without a format shows DEFAULT_PITCH_IMAGE. To use
// another photo, upload it in /admin and put its file name here.
export const PITCH_IMAGES: Record<string, string> = {
  '5-a-side': 'cc-pitch-5',
  '7-a-side': 'cc-pitch-7',
  '11-a-side': 'cc-pitch-11',
}
export const DEFAULT_PITCH_IMAGE = 'cc-pitch-7'

export type PitchAddress = {
  id: string
  name: string
  format: string
  address: string
  notes?: string
  /** Enlace de OpenStreetMap (Share -> Link) */
  mapUrl?: string
  /** URL del iframe de OpenStreetMap (Share -> HTML, solo el valor de src="...") */
  mapEmbedUrl?: string
}

export const PITCH_ADDRESSES: PitchAddress[] = [
  {
    id: 'canal-arena',
    name: 'Canal Arena',
    format: '7-a-side',
    address: 'Cornerkaai 11, Ghent',
    notes: 'A seven-a-side pitch in Ghent with floodlights and changing rooms.',
    mapUrl: 'https://www.openstreetmap.org/?mlat=51.0543&mlon=3.7174#map=15/51.0543/3.7174',
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=3.7000%2C51.0450%2C3.7350%2C51.0650&layer=mapnik&marker=51.0543%2C3.7174',
  },
  {
     id: 'corner-park',
    name: 'Corner Park',
    format: '11-a-side',
    address: 'Watersportbaan, Ghent',
    notes: 'A full-size eleven-a-side pitch by the canal in Ghent, with floodlights and changing rooms.',
    mapUrl: 'https://www.openstreetmap.org/?mlat=51.0496&mlon=3.6928#map=15/51.0496/3.6928',
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=3.6750%2C51.0400%2C3.7100%2C51.0600&layer=mapnik&marker=51.0496%2C3.6928',
  },
  {
    id: 'riverside-pitch',
    name: 'Riverside Pitch',
    format: '5-a-side',
    address: 'Graslei, Ghent',
    notes: 'A five-a-side pitch in Ghent with floodlights.',
    mapUrl: 'https://www.openstreetmap.org/?mlat=51.0549&mlon=3.7209#map=15/51.0549/3.7209',
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=3.7030%2C51.0460%2C3.7380%2C51.0640&layer=mapnik&marker=51.0549%2C3.7209',
  },
  {
    id: 'dockside-turf',
    name: 'Dockside Turf',
    format: '5-a-side',
    address: 'Dok-Noord, Ghent',
    notes: 'A five-a-side pitch near the docks in Ghent with floodlights.',
    mapUrl: 'https://www.openstreetmap.org/?mlat=51.0668&mlon=3.7335#map=15/51.0668/3.7335',
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=3.7160%2C51.0580%2C3.7510%2C51.0760&layer=mapnik&marker=51.0668%2C3.7335',
  },
  {
    id: 'citadel-field',
    name: 'Citadel Field',
    format: '7-a-side',
    address: 'Citadelpark, Ghent',
    notes: 'A seven-a-side pitch in Citadelpark, Ghent, with changing rooms.',
    mapUrl: 'https://www.openstreetmap.org/?mlat=51.0384&mlon=3.7222#map=15/51.0384/3.7222',
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=3.7047%2C51.0294%2C3.7397%2C51.0474&layer=mapnik&marker=51.0384%2C3.7222',
  },
  {
    id: 'port-stadium-pitch',
    name: 'Port Stadium Pitch',
    format: '11-a-side',
    address: 'Ghelamco Arena / Ottergemsesteenweg Zuid, Ghent',
    notes: 'A full-size eleven-a-side pitch in Ghent with floodlights and changing rooms.',
    mapUrl: 'https://www.openstreetmap.org/?mlat=51.0161&mlon=3.7341#map=15/51.0161/3.7341',
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=3.7166%2C51.0071%2C3.7516%2C51.0251&layer=mapnik&marker=51.0161%2C3.7341',
  },
]

