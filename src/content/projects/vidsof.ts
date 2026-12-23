import type { Project } from '../project.types';

export const vidsof: Project = {
  slug: 'vidsof',
  name: 'Vidsof',
  tagline: 'A video studio for phones that struggle.',
  summary:
    'For students making YouTube videos on phones with 2 GB of memory. The server does the heavy work, and a closed app never loses anything.',
  kind: 'Android app and job queue',
  year: '2026',
  status: 'Early version working',
  role: 'Design, app, API and workers',
  platforms: 'Android and iOS',
  accent: '#4B5CF0',
  device: 'voiceover-form',
  links: [],
  brief:
    'Video tools assume a strong computer. Vidsof is for students who have a modest Android phone and nothing else. The first working part turns a script into a natural voiceover through a fair queue, so a weak phone gets the same result as a strong one.',
  problem: [
    'Making a YouTube video takes a script, a voiceover, captions, images and an edit. Each step is usually a different app, and most of them crash on a phone with two or three gigabytes of memory.',
    'When an app closes halfway, the work is often gone.',
  ],
  overview: [
    'Vidsof is planned as one app for the whole process, from script to finished video. It is built in stages, and the voiceover studio is the first.',
    'You paste a script and choose a voice. The server plans the emotion, pace and pauses for each sentence, and you can watch your place in the queue.',
  ],
  features: [
    {
      title: 'Direction for every sentence',
      body: 'Each one gets its own emotion, pace, pitch and pause.',
    },
    {
      title: '49 voices',
      body: 'From several countries, including Nigeria, grouped by what they suit.',
    },
    {
      title: 'A fair queue',
      body: 'One job per person at a time, with your place and an estimate.',
    },
    { title: 'Saved as you type', body: 'Every change is kept on the phone.' },
  ],
  flow: [
    { title: 'Paste a script', body: 'Saved immediately.' },
    { title: 'Choose a voice', body: 'And hear a sample.' },
    { title: 'Join the queue', body: 'With an honest estimate.' },
    { title: 'Directed and assembled', body: 'Sentence by sentence.' },
    { title: 'Play and share', body: 'A finished MP3.' },
  ],
  decisions: [
    {
      chose: 'Heavy work on the server',
      over: 'Using the phone’s processor',
      why: 'The people it is for have the weakest phones. They should get the same quality.',
    },
    {
      chose: 'Postgres as the queue',
      over: 'Adding a separate queue service',
      why: 'It can lock and skip rows safely, which is all a queue needs. That is one less thing to run and pay for.',
    },
    {
      chose: 'Reusing my working engine unchanged',
      over: 'Rewriting it',
      why: 'I had already tuned it in an earlier tool. A checksum test proves it has not been altered.',
    },
  ],
  stack: [
    {
      name: 'Expo and TypeScript',
      role: 'App',
      why: 'Small, and quick to update on phones already out there.',
    },
    {
      name: 'FastAPI',
      role: 'API',
      why: 'The voice engine is in Python, so the API sits right beside it.',
    },
    { name: 'PostgreSQL', role: 'Data and queue', why: 'One dependable place for both.' },
    {
      name: 'Docker Compose and Caddy',
      role: 'Deployment',
      why: 'The whole system starts with one command, with HTTPS handled.',
    },
  ],
  challenges: [
    {
      title: 'Workers grabbing the same job',
      problem: 'With more than one worker, two could pick up the same voiceover and do it twice.',
      cause: 'Both can read “the next job” in the instant before either marks it as taken.',
      fix: 'Workers lock the row they pick and skip rows that are already locked, inside one database step. More workers can be added without changing any code.',
      before: 'Two workers, one job',
      after: 'One job each',
    },
    {
      title: 'Proving a rewrite behaves the same',
      problem:
        'Part of the voice code had to move from Python to TypeScript to run on the phone. A small difference would only show up as strange audio.',
      cause: 'The two languages handle text and bytes differently.',
      fix: 'I recorded the original’s exact outputs and test the new version against them.',
    },
  ],
  answers: [
    {
      question: 'Why build it in stages?',
      answer:
        'The voice step carried the most risk, so I proved it first on a real phone before building the screens around it.',
    },
  ],
  standing:
    'The first version was installed and tested on a phone. The queue and voiceover studio are built, and captions and editing come next.',
  screens: [
    {
      file: 'voiceover-form',
      alt: 'The voiceover screen',
      caption: 'Paste a script and choose a voice',
      frame: 'phone',
      width: 780,
      height: 1587,
    },
    {
      file: 'voice-picker',
      alt: 'Choosing a voice',
      caption: 'Voices, grouped by what they suit',
      frame: 'phone',
      width: 780,
      height: 1587,
    },
    {
      file: 'voiceover-progress',
      alt: 'A voiceover in progress',
      caption: 'Progress, sentence by sentence',
      frame: 'phone',
      width: 780,
      height: 1587,
    },
    {
      file: 'home',
      alt: 'The Vidsof home screen',
      caption: 'The home screen',
      frame: 'phone',
      width: 780,
      height: 1587,
    },
  ],
  filmCaption: 'From a script to a voiceover.',
};
