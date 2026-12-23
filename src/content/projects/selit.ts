import type { Project } from '../project.types';

export const selit: Project = {
  slug: 'selit',
  name: 'Selit',
  tagline: 'A student marketplace built to keep scammers out.',
  summary:
    'Buy, sell and find a room near campus. The rules that protect students live in the database, where a modified app cannot skip them.',
  kind: 'Web and mobile marketplace',
  year: '2026',
  status: 'Live',
  role: 'Design, web, mobile and database',
  platforms: 'Web, Android and iOS',
  accent: '#58B52F',
  device: 'app-home',
  links: [
    { label: 'Open Selit', href: 'https://selit-kappa.vercel.app' },
    { label: 'Read the code', href: 'https://github.com/malvisanochie1/selit' },
  ],
  brief:
    'Selit is my final-year project, built as a real product. Students buy and sell used things and find rooms near campus. Most of the work went into trust: verified people, fair prices, rooms that are really available, and safety rules that live in the database.',
  problem: [
    'When students finish school, good mattresses, fans and gas cylinders are given away or thrown out. New students arrive the same month and buy everything at full price.',
    'Finding a room is harder. People pay inspection fees for rooms that were taken long ago, or that never existed. WhatsApp groups move fast, but nobody is checked.',
  ],
  overview: [
    'Selit is a marketplace for items and apartments around campus, starting in Ogwashi-Uku, Delta State, and ready for 385 Nigerian schools. Buyers talk to sellers directly on WhatsApp or by phone, meet, inspect, then pay. Selit never touches the money.',
    'There is a website and a phone app. Both use one shared data layer, so a rule or a school added once appears in both.',
  ],
  features: [
    {
      title: 'People who are really checked',
      body: 'An ID number, an ID photo and a live three-frame selfie, looked at by a reviewer.',
    },
    {
      title: 'Prices that are too good get a second look',
      body: 'Listings far below the usual price are held for review. New sellers photograph a one-time code beside the item.',
    },
    {
      title: 'Rooms that are still free',
      body: 'Agents must confirm a room every 14 days or it disappears. Three students marking it “taken” flips it sooner.',
    },
    {
      title: 'Full cost upfront',
      body: 'Rent, agency fee and caution fee are shown together, with the first-year total.',
    },
    {
      title: 'Share my meet-up',
      body: 'Send a friend who you are meeting, where and when, in one tap.',
    },
    {
      title: 'Admin dashboard',
      body: 'Review queues, identity checks, reports, members and categories.',
    },
  ],
  flow: [
    { title: 'List it', body: 'Photos, price and school.' },
    { title: 'Checked', body: 'New sellers and odd prices wait for review.' },
    { title: 'Found', body: 'Filtered by school, condition and budget.' },
    { title: 'Talk directly', body: 'WhatsApp or a phone call.' },
    { title: 'Meet, inspect, pay', body: 'In a public place.' },
  ],
  decisions: [
    {
      chose: 'Safety rules inside the database',
      over: 'Checks in the app',
      why: 'Anyone can modify an app or call the API directly. Rules inside Postgres apply to every route in.',
    },
    {
      chose: 'No payments',
      over: 'Taking a cut of each sale',
      why: 'Holding students’ money brings disputes and regulation before there is any trust. Meeting and inspecting first is safer for everyone.',
    },
    {
      chose: 'Keeping almost nothing from an ID',
      over: 'Storing it for later',
      why: 'Only the last four characters and a keyed hash are kept, and the photos are deleted after the decision. Data I do not have cannot leak.',
    },
    {
      chose: 'Sample mode without keys',
      over: 'Waiting for a live database',
      why: 'Every screen worked with realistic data from the first day, so I could test the design before the backend existed.',
    },
  ],
  stack: [
    {
      name: 'Next.js 16',
      role: 'Website',
      why: 'Listings have to appear in search engines and preview well on WhatsApp.',
    },
    {
      name: 'Expo and React Native',
      role: 'Phone app',
      why: 'Most students are on Android, and this gives them a real app with fingerprint unlock.',
    },
    {
      name: 'Supabase Postgres',
      role: 'Database, sign-in and photos',
      why: 'Row-level security and triggers are the core of the safety design.',
    },
    {
      name: 'A shared TypeScript package',
      role: 'Types, rules and data access',
      why: 'The website and app cannot disagree about what a listing is.',
    },
    {
      name: 'PGlite',
      role: 'Database tests',
      why: 'It runs a real Postgres inside the test run, so 52 checks prove the rules on every change.',
    },
  ],
  challenges: [
    {
      title: 'Protecting rules from the app itself',
      problem:
        'With this kind of backend, the app talks to the database directly. If a rule only exists on a screen, anyone with basic tools can go around it.',
      cause: 'Anything that runs on a user’s device is under the user’s control.',
      fix: 'I moved every rule into Postgres: who may read what, which status changes are allowed, and how often someone may act. Then I wrote 52 tests that try to break them, such as approving your own listing.',
      before: 'The app says no',
      after: 'The database says no',
    },
    {
      title: 'Phone numbers without the scrapers',
      problem:
        'Buyers must be able to call sellers. But a public page full of phone numbers is a gift to spammers.',
      cause: 'Hiding a number with styling still sends it to the browser.',
      fix: 'The number is not part of the page at all. The database only releases it to a signed-in member who asks for it.',
      before: 'Hidden, but still in the page',
      after: 'Never sent until you sign in',
    },
    {
      title: 'Rooms that stay listed forever',
      problem:
        'Agents have no reason to remove a room once it is taken, so the lists fill with rooms nobody can rent.',
      cause: 'It relied on people remembering to do something that does not benefit them.',
      fix: 'Time does it instead. A room that is not confirmed within 14 days stops being readable, by a rule in the database, even if every scheduled job fails.',
    },
  ],
  answers: [
    {
      question: 'Why two apps and not just a website?',
      answer:
        'A website is what people find on Google and share. An app is what they keep, with secure storage and fingerprint unlock. Sharing the data layer made the second one much cheaper to build.',
    },
    {
      question: 'What would you add next?',
      answer:
        'I would watch how the first campus uses it before adding anything. The review queue will show where trust breaks first.',
    },
  ],
  standing: 'The website is live, starting with Ogwashi-Uku. The code is public.',
  screens: [
    {
      file: 'web-home',
      alt: 'The Selit home page',
      caption: 'The website',
      frame: 'desktop',
      width: 1440,
      height: 900,
    },
    {
      file: 'web-browse',
      alt: 'Browsing items with filters',
      caption: 'Browsing by category, school and budget',
      frame: 'desktop',
      width: 1440,
      height: 900,
    },
    {
      file: 'app-home',
      alt: 'The app home screen',
      caption: 'The phone app',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'app-apartment',
      alt: 'An apartment with its full cost',
      caption: 'The full first-year cost, shown upfront',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'app-sell',
      alt: 'Choosing what to list',
      caption: 'Listing an item or a room',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'app-account',
      alt: 'A verified account',
      caption: 'A verified account',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
  ],
  filmCaption: 'The website and app together. Shown with sample listings.',
};
