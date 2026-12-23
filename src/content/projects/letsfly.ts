import type { Project } from '../project.types';

export const letsfly: Project = {
  slug: 'letsfly',
  name: 'LetsFly',
  tagline: 'Book a flight the way you would ask a travel agent.',
  summary:
    'Call the assistant, say where and when, and it finds the best-value flight. It pays only after two yeses and your fingerprint.',
  kind: 'Android app with voice booking',
  year: '2026',
  status: 'Working end to end in test mode',
  role: 'Design, app, API and voice assistant',
  platforms: 'Android, iOS and web',
  accent: '#7C45F0',
  device: 'home',
  links: [],
  brief:
    'LetsFly puts a travel agent behind one gold button. You speak, it searches, recommends and books. The hard part was making a talking assistant safe enough to spend money, so the assistant can suggest a payment but can never make one by itself.',
  problem: [
    'Booking a flight in Nigeria often means calling an agent, because the agent does the comparing for you. Booking sites hand that work back: long lists, sorted by price, with the details that matter hidden behind taps.',
    'For a first-time flyer, it is worse. They do not know what to compare, or what a mistake will cost them.',
  ],
  overview: [
    'You tap Call booking assistant and speak normally, for example “Lagos to Abuja next Friday, under 150 thousand”. It asks only for what is missing, searches, and reads back the best option while showing alternatives on the screen.',
    'You confirm twice by voice, then approve on screen with a fingerprint or PIN. Everything can also be done by hand in a few taps.',
  ],
  features: [
    {
      title: 'A real conversation',
      body: 'It works like a phone call. You can interrupt it, change your mind, or name a budget halfway through.',
    },
    {
      title: 'Best value, not just cheapest',
      body: 'Fares are ranked on price, seat comfort, reviews and punctuality, the way an experienced agent would weigh them.',
    },
    {
      title: 'Two yeses, then your finger',
      body: 'No payment happens without two clear confirmations and a fingerprint or PIN.',
    },
    {
      title: 'Ticket in your hand',
      body: 'A boarding pass with a QR code and booking reference, saved in Trips and shareable as a PDF.',
    },
    {
      title: 'A guide that points',
      body: '“Show me” puts a spotlight on the real button on the real screen, for people who have never flown.',
    },
    {
      title: 'Five colour themes',
      body: 'The whole app changes colour at once, including sheets and buttons.',
    },
  ],
  flow: [
    { title: 'Speak', body: 'Where, when and how much.' },
    { title: 'Search and rank', body: 'Live fares, scored for value.' },
    { title: 'Agree twice', body: 'Two separate confirmations.' },
    { title: 'Approve on screen', body: 'Fingerprint or PIN.' },
    { title: 'Price checked again', body: 'Then the card is charged and the ticket issued.' },
  ],
  decisions: [
    {
      chose: 'Approval outside the conversation',
      over: 'Letting the assistant pay after a yes',
      why: 'A microphone can mishear, and anyone in the room can say yes. Money needs a second kind of proof.',
    },
    {
      chose: 'A value score',
      over: 'Sorting by price',
      why: 'The cheapest flight that leaves late with no bag is often not the one people are happy with.',
    },
    {
      chose: 'Single-use tokens for the voice line',
      over: 'Putting the voice key in the app',
      why: 'Anything inside an app can be extracted. The server gives each call a token that works once.',
    },
    {
      chose: 'Checking the price again before charging',
      over: 'Trusting the price on the screen',
      why: 'Fares move while people think. Nobody should be charged a number they did not agree to.',
    },
  ],
  stack: [
    {
      name: 'Expo and React Native',
      role: 'App',
      why: 'Native audio, fingerprint and secure storage, from one TypeScript codebase.',
    },
    {
      name: 'Gemini Live over WebSocket',
      role: 'Voice assistant',
      why: 'It listens and speaks directly, so replies feel natural instead of waiting for three separate steps.',
    },
    {
      name: 'Express 5, Zod and Argon2id',
      role: 'API and security',
      why: 'Strict input checks, and a password and PIN hash that is slow to attack.',
    },
    {
      name: 'Duffel',
      role: 'Flights',
      why: 'One modern API for airline search and ticketing, with a full test mode.',
    },
    {
      name: 'Paystack',
      role: 'Payments',
      why: 'The local standard for cards, with signed webhooks so a payment cannot be faked.',
    },
    {
      name: 'Supabase Postgres',
      role: 'Database',
      why: 'Bookings, payments and passengers need real transactions.',
    },
  ],
  challenges: [
    {
      title: 'The assistant kept hearing itself',
      problem:
        'On a phone’s loudspeaker, the assistant’s own voice went back into the microphone. It answered itself, and the call fell apart.',
      cause:
        'I was playing its voice as media, like music. Phones only cancel echo for audio they know is a phone call.',
      fix: 'Both directions now use the phone’s voice-call audio, which turns on its built-in echo cancellation. The microphone is also held while the assistant speaks, and tapping the orb interrupts it.',
      before: 'The assistant answers its own voice',
      after: 'It speaks, then listens to you',
    },
    {
      title: 'The colours were right everywhere except Android',
      problem:
        'In the browser the themes worked. On a real Android phone, pages went dark and selected buttons went blank.',
      cause:
        'The theme colours were set on a wrapper view that the styling library does not read on Android. Some phone makers also force their own dark mode onto apps.',
      fix: 'I moved the colours to a core view, where Android does read them, and switched off the automatic darkening. It taught me to trust a real phone over a browser preview.',
      before: 'Dark pages, blank buttons',
      after: 'The same colours on every phone',
    },
    {
      title: 'The Android build ran out of memory',
      problem: 'The cloud build that produces the installable app failed partway through.',
      cause: 'It was compiling for every processor type at once, on a machine with limited memory.',
      fix: 'I capped the build’s memory and targeted 64-bit ARM, which modern Android phones use. Builds became faster, and a new version now publishes its own download link.',
    },
  ],
  answers: [
    {
      question: 'What happens if the assistant misunderstands?',
      answer:
        'It reads the flight back, and the details stay on screen. It then needs two confirmations and an approval by hand. A misheard word cannot become a charge.',
    },
    {
      question: 'Why is it in test mode?',
      answer:
        'Selling real tickets needs airline and payment agreements. The full journey runs with test flights and test cards, so moving to live means changing keys, not rewriting the app.',
    },
  ],
  standing: 'Search, voice booking, payment and ticketing all work end to end in test mode.',
  screens: [
    {
      file: 'home',
      alt: 'The LetsFly home screen',
      caption: 'Search by hand, or call the assistant',
      frame: 'phone',
      width: 420,
      height: 909,
    },
    {
      file: 'results',
      alt: 'Flights ranked by value',
      caption: 'Ranked by value, not only by price',
      frame: 'phone',
      width: 420,
      height: 909,
    },
    {
      file: 'details',
      alt: 'Flight details',
      caption: 'Bags, comfort and punctuality in plain words',
      frame: 'phone',
      width: 420,
      height: 909,
    },
    {
      file: 'confirm',
      alt: 'Payment confirmation',
      caption: 'Asked before paying',
      frame: 'phone',
      width: 420,
      height: 909,
    },
    {
      file: 'approve',
      alt: 'PIN approval',
      caption: 'Approved by hand, never by voice',
      frame: 'phone',
      width: 420,
      height: 909,
    },
    {
      file: 'ticket',
      alt: 'A boarding pass',
      caption: 'The boarding pass',
      frame: 'phone',
      width: 420,
      height: 909,
    },
  ],
  filmCaption: 'From search to boarding pass. Shown with test flights.',
};
