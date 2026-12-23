import type { Project } from '../project.types';

export const gbemibakes: Project = {
  slug: 'gbemibakes',
  name: 'GbemiBakes',
  tagline: 'Online ordering for a home bakery that cannot be overbooked.',
  summary:
    'Customers order by tapping, by voice note or by talking. Full days grey themselves out, and the owner runs it all from one page.',
  kind: 'Website and ordering system',
  year: '2026',
  status: 'Live',
  role: 'Design, website, API and owner tools',
  platforms: 'Web',
  accent: '#D8232F',
  device: 'order-treats',
  links: [
    { label: 'Open GbemiBakes', href: 'https://gbemibake.vercel.app' },
    { label: 'Read the code', href: 'https://github.com/malvisanochie1/gbemibake' },
  ],
  brief:
    'A home baker takes orders by chat, and details get lost. This site turns that into a proper order: what, when, for whom, and what the card should say. The server prices everything and refuses a day that is already full.',
  problem: [
    'Orders for a home bakery usually arrive as scattered messages. The date is in one, the flavour in another, and the note for the card in a voice message.',
    'One person can only bake so much in a day. Nothing in a chat stops an eleventh order on a day with room for ten.',
  ],
  overview: [
    'Customers build an order in four steps: treats, day, details and review. They can record a voice note, or let an assistant ask the questions and fill the order in as they talk.',
    'Every order gets a number and a private tracking page. The owner sees new orders, moves them along and replies on WhatsApp in one tap.',
  ],
  features: [
    { title: 'A calendar that knows the limit', body: 'Full days and days off cannot be picked.' },
    {
      title: 'Voice notes that become text',
      body: 'The words appear underneath, ready to correct.',
    },
    {
      title: 'Order by talking',
      body: 'An assistant with a Nigerian voice fills in the order on screen.',
    },
    { title: 'Live tracking', body: 'From received to baking to delivered, on a private link.' },
    {
      title: 'Referral links',
      body: 'Every customer gets one, and referred orders are flagged for a gift.',
    },
    {
      title: 'One page for the owner',
      body: 'Search, status, bookings for the next two weeks, and settings.',
    },
  ],
  flow: [
    { title: 'Choose treats', body: 'With a live total.' },
    { title: 'Pick a free day', body: 'Full days are closed.' },
    { title: 'Add the details', body: 'Card note and voice note.' },
    { title: 'Priced on the server', body: 'And the day checked again.' },
    { title: 'Track it', body: 'Until it arrives.' },
  ],
  decisions: [
    {
      chose: 'Prices worked out on the server',
      over: 'Trusting the total from the browser',
      why: 'Anyone can edit what a browser sends. The server rebuilds every total from its own menu.',
    },
    {
      chose: 'A separate API',
      over: 'Everything inside the website',
      why: 'The rules can be tested on their own, and a phone app could use them later.',
    },
    {
      chose: 'CSS animation',
      over: 'An animation library',
      why: 'Most customers are on phones. Removing the library made the page lighter and smoother.',
    },
  ],
  stack: [
    {
      name: 'Next.js 16',
      role: 'Website',
      why: 'Fast first load and good link previews, which is how most customers arrive.',
    },
    {
      name: 'Express 5 and Zod',
      role: 'API',
      why: 'Small, clear, and strict about what it accepts.',
    },
    {
      name: 'PostgreSQL with Drizzle',
      role: 'Database',
      why: 'The daily limit needs real transactions, so two people cannot take the last slot.',
    },
    {
      name: 'Whisper and Gemini Live',
      role: 'Voice',
      why: 'One turns voice notes into text. The other holds the conversation.',
    },
    {
      name: 'Vitest with real Postgres',
      role: 'Tests',
      why: 'Booking rules are tested against the same database used in production.',
    },
  ],
  challenges: [
    {
      title: 'A beautiful page that felt slow on phones',
      problem: 'The opening looked good on a laptop, but it dragged on a normal phone.',
      cause:
        'The intro ran too long, a library handled every animation, and large glowing shapes moved constantly.',
      fix: 'I cut the intro to 2.3 seconds, replaced the library with CSS and one scroll observer, and kept the glows still on phones. Sections now begin to appear just before you reach them.',
      before: 'Wait, then scroll',
      after: 'Scroll straight away',
    },
    {
      title: 'Voice calls that failed without a reason',
      problem: 'Some calls to the assistant did not connect, and nobody could tell why.',
      cause:
        'The page only knew that the call had ended. Failed attempts also counted against the daily limit.',
      fix: 'The owner now sees the actual reason, and failed calls no longer count. I later moved the assistant to a different voice service, with a Nigerian voice.',
    },
  ],
  answers: [
    {
      question: 'Can the assistant change a price?',
      answer:
        'No. It can only fill in the same form a customer fills in. The server sets the price.',
    },
  ],
  standing: 'Live, with ordering, tracking and the owner’s page.',
  screens: [
    {
      file: 'home',
      alt: 'The GbemiBakes home page',
      caption: 'The home page',
      frame: 'desktop',
      width: 1200,
      height: 750,
    },
    {
      file: 'admin-orders',
      alt: 'The owner’s orders page',
      caption: 'The owner’s page',
      frame: 'desktop',
      width: 1200,
      height: 750,
    },
    {
      file: 'order-treats',
      alt: 'Choosing treats',
      caption: 'Choose treats',
      frame: 'phone',
      width: 390,
      height: 844,
    },
    {
      file: 'order-date',
      alt: 'Picking a day',
      caption: 'Pick a day that is not full',
      frame: 'phone',
      width: 390,
      height: 844,
    },
    {
      file: 'order-details',
      alt: 'Adding a note and voice note',
      caption: 'Add a note, in writing or by voice',
      frame: 'phone',
      width: 390,
      height: 844,
    },
    {
      file: 'order-tracking',
      alt: 'Tracking an order',
      caption: 'Follow the order',
      frame: 'phone',
      width: 390,
      height: 844,
    },
  ],
  filmCaption: 'Ordering, tracking and the owner’s view.',
};
