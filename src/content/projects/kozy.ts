import type { Project } from '../project.types';

export const kozy: Project = {
  slug: 'kozy',
  name: 'Kozy',
  tagline: 'Short stays in Lagos, with someone you can call.',
  summary:
    'Browse apartments, or phone Tola, an assistant who checks dates and holds a place for you. Double booking is impossible by design.',
  kind: 'Android app with voice booking',
  year: '2026',
  status: 'Built and tested on Android',
  role: 'Design, app, API and voice assistant',
  platforms: 'Android, iOS and web',
  accent: '#5A43F2',
  device: 'home',
  links: [],
  brief:
    'Kozy is a booking app for shortlets in Lagos. You can browse by hand or talk to an assistant, and both use the same live calendar. Two guests can never hold the same night, because the database itself refuses.',
  problem: [
    'Shortlets are often booked through long chats: is it free, how much, send pictures, is it still free? By the time you decide, someone else has paid.',
    'Some people prefer to browse. Others would rather ask a person. Most apps only serve the first group.',
  ],
  overview: [
    'Guests filter apartments by area, look through real rooms, and see booked nights greyed out. Reserving holds the dates for ten minutes while they pay by transfer.',
    'Or they call Tola from inside the app. She answers questions, puts the apartments she mentions on the screen, and can hold one while you talk.',
  ],
  features: [
    {
      title: 'Live availability',
      body: 'Booked nights are greyed out, for the app and the assistant alike.',
    },
    { title: 'Call Tola', body: 'A voice call that carries on while you move around the app.' },
    { title: 'A ten-minute hold', body: 'Time to pay without racing anyone.' },
    {
      title: 'Payments the owner confirms',
      body: 'The booking is placed after “I’ve sent the money” and confirmed by the owner.',
    },
    {
      title: 'Browsing without internet',
      body: 'The list still opens when the server cannot be reached.',
    },
    { title: 'Fingerprint lock', body: 'The app locks after five minutes away.' },
  ],
  flow: [
    { title: 'Browse or call', body: 'By hand or by voice.' },
    { title: 'Pick dates', body: 'Priced by the server.' },
    { title: 'Hold for ten minutes', body: 'The nights are yours.' },
    { title: 'Pay by transfer', body: 'Then tap “I’ve sent the money”.' },
    { title: 'Owner confirms', body: 'The trip is booked.' },
  ],
  decisions: [
    {
      chose: 'One row in the database for every booked night',
      over: 'Checking for overlaps in code',
      why: 'Two requests can pass a check at the same moment. The database cannot store the same night twice.',
    },
    {
      chose: 'Cards on screen during the call',
      over: 'Voice only',
      why: 'Nobody can choose an apartment from a description alone.',
    },
    {
      chose: 'Bank transfer',
      over: 'Cards first',
      why: 'It is how most people here already pay for a stay.',
    },
  ],
  stack: [
    {
      name: 'Expo and React Native',
      role: 'App',
      why: 'One codebase, with updates that reach phones without a new install.',
    },
    {
      name: 'Express 5 and Zod',
      role: 'API',
      why: 'The app and the voice assistant use the same checked routes.',
    },
    {
      name: 'PostgreSQL',
      role: 'Bookings',
      why: 'The rule against double booking is part of the table.',
    },
    {
      name: 'ElevenLabs Agents',
      role: 'Voice',
      why: 'Natural Nigerian voices, and it can call my API during the conversation.',
    },
    {
      name: 'Reanimated',
      role: 'Motion',
      why: 'Animation runs outside the main thread, so it stays smooth on cheaper phones.',
    },
  ],
  challenges: [
    {
      title: 'Tola read computer code out loud',
      problem:
        'In the middle of a friendly call, she would read tool syntax aloud, or get today’s date wrong.',
      cause:
        'The model behind the voice was not reliable at using tools, and nobody had told it the date.',
      fix: 'I moved to a model that calls tools properly, gave it the date at the start of each call, and made sure tool text can never reach the voice.',
      before: 'She reads out the machinery',
      after: 'She just answers',
    },
    {
      title: 'The call died when you left the screen',
      problem: 'If you opened an apartment while talking, the call ended.',
      cause: 'The call belonged to the call screen. When the screen closed, so did the call.',
      fix: 'The call now lives at the root of the app, with a small floating bar to return to it. It only ends when you hang up or leave the app.',
    },
    {
      title: 'Bookings vanished when the server restarted',
      problem: 'A restart wiped accounts and holds.',
      cause: 'The first version kept everything in memory.',
      fix: 'Everything moved to Postgres. The tests now include restarting the server and checking that nothing is lost.',
    },
  ],
  answers: [
    {
      question: 'Can the assistant take a payment?',
      answer:
        'No. She can hold an apartment for ten minutes. Paying and confirming are always done by people.',
    },
  ],
  standing: 'The app, API and voice assistant are built. The apartments shown are sample listings.',
  screens: [
    {
      file: 'home',
      alt: 'Browsing stays in Kozy',
      caption: 'Browse by area, or call Tola',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'listing',
      alt: 'An apartment in Kozy',
      caption: 'Swipe through the rooms',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'dates',
      alt: 'Choosing dates in Kozy',
      caption: 'Pick nights and see the full price',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'welcome',
      alt: 'The Kozy welcome screen',
      caption: 'The welcome screen',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
  ],
  filmCaption: 'Finding a stay and picking the nights. Shown with sample listings.',
};
