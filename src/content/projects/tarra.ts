import type { Project } from '../project.types';

export const tarra: Project = {
  slug: 'tarra',
  name: 'Tarra Coffee',
  tagline: 'Scroll from a seed to a cup of coffee.',
  summary:
    'A coffee shop where scrolling grows the tree, splits the cherry, roasts the beans and pours the cup, then lets you buy the bag.',
  kind: '3D shop',
  year: '2026',
  status: 'Concept with working checkout',
  role: 'Design, 3D, sound and build',
  platforms: 'Web',
  accent: '#B06A34',
  device: 'seed',
  links: [],
  brief:
    'Tarra tells the whole life of a coffee bean in one scroll, from real-time 3D into film, and ends in a shop with live prices. It was an exercise in making a long story feel like one continuous shot, and in connecting it to a real store.',
  problem: [
    'Most coffee sites show a bag and ask for money. Nothing explains why one bag costs more than another.',
    'I wanted the page itself to be the explanation, and to end somewhere you can really buy.',
  ],
  overview: [
    'One seed drops into the soil, becomes a tree, and its cherries ripen. A cherry opens, and the beans are roasted, ground, poured and stirred. Every stage follows from the last with no cuts.',
    'At the end, the shop shows live prices, and the basket checks out on a real store.',
  ],
  features: [
    { title: 'One continuous shot', body: 'From seed to spoon, controlled only by scrolling.' },
    {
      title: 'Sound for what you see',
      body: 'The sprout, the roast, the pour. It stays off until you turn it on.',
    },
    { title: 'Live prices', body: 'Products and prices come from the store, not from the page.' },
    { title: 'A real basket', body: 'Quantities, subtotal and checkout.' },
  ],
  flow: [
    { title: 'Seed', body: 'It falls and takes root.' },
    { title: 'Tree', body: 'Leaves, then ripe cherries.' },
    { title: 'Roast', body: 'Until the first crack.' },
    { title: 'Pour', body: 'And stir.' },
    { title: 'Buy', body: 'With a live price.' },
  ],
  decisions: [
    {
      chose: 'One story clock',
      over: 'Separate animations for each scene',
      why: 'The picture, words and sounds all read the same time, so they cannot drift apart.',
    },
    {
      chose: 'Prices checked on the server at checkout',
      over: 'Using the price in the basket',
      why: 'A basket lives in the browser, where it can be edited.',
    },
    {
      chose: 'Sound off by default',
      over: 'Playing it immediately',
      why: 'Surprising people with noise is the fastest way to lose them.',
    },
  ],
  stack: [
    {
      name: 'Three.js',
      role: '3D scene',
      why: 'Direct control over every object, from the falling seed to the roasting beans. The cup and pour are film frames, driven by the same scroll.',
    },
    {
      name: 'Next.js 16',
      role: 'Site and server routes',
      why: 'The store connection stays on the server.',
    },
    { name: 'Lenis', role: 'Scroll', why: 'Smooth input makes the story feel filmed.' },
  ],
  challenges: [
    {
      title: 'Keeping picture, words and sound together',
      problem:
        'People scroll at different speeds, stop, and go back. Sounds would play for something no longer on screen.',
      cause: 'Timers count seconds. A scroll story has no seconds.',
      fix: 'Scroll position becomes a single story time. Each sound belongs to a range of that time, so the tree only makes its sound while it is actually growing.',
      before: 'Sounds on a timer',
      after: 'Sounds tied to the scene',
    },
  ],
  answers: [
    {
      question: 'Is the shop real?',
      answer:
        'The brand is a concept. The products, live prices and checkout link run on a real store platform.',
    },
  ],
  standing: 'The full story and shop are working.',
  screens: [
    {
      file: 'seed',
      alt: 'A coffee seed above the soil',
      caption: 'It begins with a seed',
      frame: 'desktop',
      width: 1120,
      height: 700,
    },
    {
      file: 'tree',
      alt: 'A coffee tree with ripe cherries',
      caption: 'The tree grows as you scroll',
      frame: 'desktop',
      width: 1120,
      height: 700,
    },
    {
      file: 'pour',
      alt: 'Coffee being poured',
      caption: 'The pour',
      frame: 'desktop',
      width: 1120,
      height: 700,
    },
  ],
  filmCaption: 'Recorded from the site as it scrolls.',
};
