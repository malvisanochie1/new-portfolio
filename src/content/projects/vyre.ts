import type { Project } from '../project.types';

export const vyre: Project = {
  slug: 'vyre',
  name: 'VYRE',
  tagline: 'A drink launch told in 3D, without a single 3D file.',
  summary:
    'A scroll story for an imaginary energy drink. Every can, label and light is drawn by code, in real time.',
  kind: '3D website concept',
  year: '2026',
  status: 'Concept, complete',
  role: 'Design, 3D and build',
  platforms: 'Web',
  accent: '#E01A5B',
  device: 'carousel',
  links: [],
  brief:
    'VYRE is a made-up brand I used to learn real-time 3D properly. You spin a carousel of cans, pick a flavour, and that can travels with you through the page. There are no models or images to download, because the code builds everything.',
  problem: [
    'Product sites in 3D are often slow, because each product is a heavy file. Eight flavours would mean eight downloads.',
    'I also wanted the 3D to carry the story, instead of being decoration behind it.',
  ],
  overview: [
    'The page opens with eight cans on a stage. The one you choose follows you as you scroll, turning to show the part being described, until the full line-up at the end.',
    'Changing the flavour changes the light, the colours and the text across the whole page.',
  ],
  features: [
    {
      title: 'Cans built from code',
      body: 'Shape, metal and label are all generated in the browser.',
    },
    { title: 'One can, one journey', body: 'It moves between chapters without a cut.' },
    { title: 'Eight flavours', body: 'Each one recolours the entire page.' },
    { title: 'Drag to explore', body: 'The carousel works with a mouse, a finger or the arrows.' },
  ],
  flow: [
    { title: 'Choose a can', body: 'From the carousel.' },
    { title: 'Scroll', body: 'It leaves the stage with you.' },
    { title: 'Learn', body: 'It turns to face each fact.' },
    { title: 'Compare', body: 'The full line-up.' },
  ],
  decisions: [
    {
      chose: 'Generated geometry',
      over: 'Downloaded models',
      why: 'Eight products cost almost nothing to load, and a label can be changed in one line.',
    },
    {
      chose: 'Position calculated from scroll',
      over: 'Pre-recorded animation',
      why: 'You can stop, reverse or jump anywhere and it is always right.',
    },
  ],
  stack: [
    {
      name: 'React Three Fiber',
      role: '3D scene',
      why: 'It lets the 3D world share state with the page around it.',
    },
    {
      name: 'GSAP and Lenis',
      role: 'Scroll',
      why: 'Precise scroll positions, and movement with a little weight.',
    },
    { name: 'Next.js 16', role: 'Site', why: 'The text is ready before the 3D arrives.' },
    {
      name: 'Zustand',
      role: 'Shared state',
      why: 'The chosen flavour is read by both the page and the scene.',
    },
  ],
  challenges: [
    {
      title: 'Cans that jumped between chapters',
      problem:
        'Each chapter needs the can in a different place. Switching between those poses looked like a cut.',
      cause: 'Each section was controlling the can by itself.',
      fix: 'One function now decides every pose. It works out how far you are between two chapters and blends them, then softens the movement so the can feels heavy.',
      before: 'Each section moves the can',
      after: 'One path through the whole page',
    },
  ],
  answers: [
    {
      question: 'Is VYRE a real client?',
      answer: 'No, it is my own concept. I made the brand so I could focus on the engineering.',
    },
  ],
  standing: 'Complete as a concept.',
  screens: [
    {
      file: 'carousel',
      alt: 'The can carousel',
      caption: 'The opening carousel',
      frame: 'desktop',
      width: 1120,
      height: 700,
    },
    {
      file: 'story',
      alt: 'A can beside a headline',
      caption: 'The chosen can carries the story',
      frame: 'desktop',
      width: 1120,
      height: 700,
    },
    {
      file: 'lineup',
      alt: 'All eight cans',
      caption: 'Eight flavours, all generated',
      frame: 'desktop',
      width: 1120,
      height: 700,
    },
  ],
  filmCaption: 'Recorded from the site as it scrolls.',
};
