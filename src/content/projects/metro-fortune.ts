import type { Project } from '../project.types';

export const metroFortune: Project = {
  slug: 'metro-fortune',
  name: 'Metro Fortune',
  tagline: 'Three businesses, one clear front door.',
  summary:
    'A website for a savings cooperative, a logistics company and a management firm in Asaba, which the owner can edit without a developer.',
  kind: 'Business website',
  year: '2026',
  status: 'Built for a business in Asaba',
  role: 'Design, build and content system',
  platforms: 'Web',
  accent: '#D19A14',
  device: 'calculator',
  links: [],
  brief:
    'Metro Fortune runs three businesses that customers knew separately. I brought them under one site, made every page lead to a WhatsApp chat with the message already written, and gave the owner a simple editor for the content.',
  problem: [
    'The group had three services and no single place that explained them. Market traders and workers needed to understand saving and borrowing in plain numbers.',
    'The owner also needed to change text, news and people without calling a developer each time.',
  ],
  overview: [
    'The site presents the cooperative, logistics and management businesses with 17 service pages, a membership page, and a calculator that shows what a daily saving becomes.',
    'Everything leads to WhatsApp, because that is where these customers already talk.',
  ],
  features: [
    { title: 'Savings and loan calculator', body: 'Move a slider and see the result in naira.' },
    {
      title: 'WhatsApp with the message written',
      body: 'Each service opens a chat that already says what it is about.',
    },
    { title: 'Scan to register', body: 'A QR code for people standing in the office.' },
    {
      title: 'The owner’s editor',
      body: 'Text, services, news and leadership, live within seconds of publishing.',
    },
  ],
  flow: [
    { title: 'Land', body: 'See the three services.' },
    { title: 'Plan', body: 'Try the calculator.' },
    { title: 'Read', body: 'Open a service.' },
    { title: 'Chat', body: 'WhatsApp, already written.' },
  ],
  decisions: [
    {
      chose: 'WhatsApp as the main action',
      over: 'A long contact form',
      why: 'Customers trust a chat with a person. A form stays as the fallback.',
    },
    {
      chose: 'Service pages made from data',
      over: 'Seventeen separate files',
      why: 'One design, one place to fix, and the owner can add another.',
    },
    {
      chose: 'Content with built-in defaults',
      over: 'Depending on the editor being online',
      why: 'If the content service is down, the site still shows complete pages.',
    },
  ],
  stack: [
    {
      name: 'Next.js 16',
      role: 'Website',
      why: 'Pages are ready before anyone asks, and refresh when content changes.',
    },
    {
      name: 'Sanity',
      role: 'Content editor',
      why: 'It sits inside the site, so the owner has one address to remember.',
    },
    {
      name: 'Zod',
      role: 'Validation',
      why: 'Content from the editor is checked, so a missing field cannot break a page.',
    },
    { name: 'Motion', role: 'Animation', why: 'A few calm transitions.' },
  ],
  challenges: [
    {
      title: 'QR codes that phones could not read',
      problem: 'The code in the footer looked fine, but some cameras would not scan it.',
      cause:
        'It was small, had no empty space around it, and held a long link, which makes the pattern dense.',
      fix: 'I shortened the link, made the code larger and gave it a proper quiet border.',
      before: 'Looks right, does not scan',
      after: 'Scans the first time',
    },
    {
      title: 'A menu that opened in the wrong place',
      problem: 'On phones, opening the menu halfway down a page showed it cut off.',
      cause: 'It was positioned inside the header, which changes as you scroll.',
      fix: 'The menu now renders at the top level of the page, so it always covers the screen, wherever you are.',
    },
  ],
  answers: [
    {
      question: 'Can the owner break the site by editing it?',
      answer:
        'No. The editor only accepts valid content, and anything missing falls back to a safe default.',
    },
  ],
  standing: 'Version 1 is complete.',
  screens: [
    {
      file: 'desktop-home',
      alt: 'The Metro Fortune home page',
      caption: 'The home page',
      frame: 'desktop',
      width: 1440,
      height: 900,
    },
    {
      file: 'calculator',
      alt: 'The savings calculator',
      caption: 'The savings calculator',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'services',
      alt: 'The services page',
      caption: 'Services',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'membership',
      alt: 'The membership page',
      caption: 'Scan to register',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
  ],
  filmCaption: 'The site on desktop and phone.',
};
