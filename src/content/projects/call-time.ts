import type { Project } from '../project.types';

export const callTime: Project = {
  slug: 'call-time',
  name: 'Call Time',
  tagline: 'Go live as a character, from an ordinary laptop.',
  summary:
    'A creator’s face and voice become a licensed character in real time, inside OBS, Zoom or Chrome. The heavy work happens on a rented GPU.',
  kind: 'Real-time video platform',
  year: '2026',
  status: 'In active development',
  role: 'System design, frontend, backend and infrastructure',
  platforms: 'Linux app, web dashboard, GPU worker',
  accent: '#F2685A',
  device: 'phone',
  links: [],
  brief:
    'Call Time is for agencies whose creators stream as characters. The creator presses Start on a normal laptop, and a GPU in Europe animates the character and converts the voice, live. I designed the whole system: the desktop app, the GPU worker, the dashboard, and the consent, cost and security rules around them.',
  problem: [
    'Streaming as a character normally needs a powerful gaming computer and several programs that have to be set up by hand. Many creators have neither.',
    'Agencies have a second problem. They own or license the characters and voices, but once those files sit on a creator’s laptop, they have lost control of them. And with voices and faces, permission has to be real, recorded and easy to withdraw.',
  ],
  overview: [
    'The creator opens a small app and presses Start. Their camera and voice travel to a GPU worker, which draws the character and converts the voice, and both come back as an ordinary camera and microphone. Any app that accepts a webcam accepts Call Time.',
    'The agency runs everything from a web dashboard: who may use which character, which voices have signed consent, and when GPUs start and stop. The character files never leave the server.',
  ],
  features: [
    {
      title: 'A camera and mic every app understands',
      body: 'It appears as “Call Time Cam” and “Call Time Mic” in OBS, Zoom, Discord and Chrome, with nothing to configure in those apps.',
    },
    {
      title: 'Your phone as the camera',
      body: 'Scan a QR code and the phone streams its camera to the laptop over Wi-Fi, with nothing to install.',
    },
    {
      title: 'A mode for weak internet',
      body: 'Instead of video, it can send only face movement: about 20 kilobits a second instead of one to two megabits.',
    },
    {
      title: 'Consent built into the data',
      body: 'A voice cannot be switched on without a signed consent record. Withdrawing consent switches it off everywhere.',
    },
    {
      title: 'Characters the creator cannot copy',
      body: 'The app never receives the artwork, the models or the voice samples. It only receives the finished picture and sound.',
    },
    {
      title: 'GPUs that switch themselves off',
      body: 'A worker shuts down 60 seconds after the last call, and always by its deadline.',
    },
  ],
  flow: [
    { title: 'Start', body: 'The app sends its licence key to the dashboard.' },
    {
      title: 'Signed session',
      body: 'The dashboard returns a short pass naming the character and voice.',
    },
    { title: 'Through the relay', body: 'Camera and voice travel to the GPU worker.' },
    { title: 'Rendered live', body: 'The worker draws the character and converts the voice.' },
    { title: 'Back as a webcam', body: 'Zoom, OBS or Chrome sees a normal camera.' },
  ],
  decisions: [
    {
      chose: 'A rented GPU in the cloud',
      over: 'Running on the creator’s laptop',
      why: 'A 4 GB Core i3 laptop becomes enough, and the agency’s characters never leave the server.',
    },
    {
      chose: 'WebRTC',
      over: 'Sending video over ordinary web requests',
      why: 'It is built for live conversation: low delay, and it adapts when the connection gets worse.',
    },
    {
      chose: 'A plugin system for characters and voices',
      over: 'One engine wired in everywhere',
      why: 'This field moves every month. A new engine plugs into the worker by name and no creator has to update their app.',
    },
    {
      chose: 'Models with commercial licences',
      over: 'The most popular ones',
      why: 'Several well-known face models are for non-commercial use only. I replaced them early instead of discovering it with a paying customer.',
    },
    {
      chose: 'A free mode that runs on the CPU',
      over: 'Needing a GPU to test anything',
      why: 'The whole loop, from camera to character and back, can be tested for nothing.',
    },
  ],
  stack: [
    {
      name: 'Python, FastAPI and aiortc',
      role: 'GPU worker and desktop app',
      why: 'The machine-learning models live in Python, and aiortc gives direct control over live audio and video.',
    },
    {
      name: 'Next.js 16 on Vercel',
      role: 'Agency dashboard',
      why: 'Pages and protected server routes in one place, so provider keys never reach the browser.',
    },
    {
      name: 'Supabase Postgres',
      role: 'Data and private files',
      why: 'Consent rules are database constraints, so even a bug in the app cannot switch on a voice without consent.',
    },
    {
      name: 'Runpod',
      role: 'GPUs on demand',
      why: 'Paid by use, with European data centres, and controlled entirely through an API.',
    },
    {
      name: 'TURN relay',
      role: 'Network path',
      why: 'The GPU machines cannot receive the kind of traffic live video normally uses, so everything goes through a relay.',
    },
    {
      name: 'Docker and GitHub Actions',
      role: 'Builds and checks',
      why: 'Every change to the engines is tested with the real models before it ships.',
    },
  ],
  challenges: [
    {
      title: 'The GPU could not receive live video',
      problem:
        'Live video normally travels over UDP. The GPU machines I use only accept HTTP and TCP, so a direct call could never connect.',
      cause: 'It is a limit of the provider’s network, not something I could configure.',
      fix: 'I made a relay part of the design. The worker reaches the relay over TCP, or over TLS on port 443, and the laptop still uses the faster route on its side. Two relay providers sit side by side in the settings. Each key is tested against the real provider before anything switches.',
      before: 'Laptop → GPU: refused',
      after: 'Laptop → relay → GPU',
    },
    {
      title: 'The lips moved before the voice arrived',
      problem:
        'Converting a voice takes longer than drawing a face. The character’s mouth finished the sentence before anyone heard it.',
      cause:
        'The voice model works on blocks of 200 milliseconds and needs a moment for each one. Video has no such wait.',
      fix: 'I gave the voice a fixed, known delay and held the video back by exactly the same amount, counted from the moment each camera frame arrived. The worker keeps drawing while earlier frames wait, so the frame rate does not drop. To the listener it feels like ordinary network delay.',
      before: 'Lips first, voice later',
      after: 'Lips and voice together',
    },
    {
      title: 'The creator’s real face must never appear',
      problem:
        'If the stream drops or face tracking slips for one frame, the easy fallback is to show the camera. For someone who streams as a character, that is the worst thing that could happen.',
      cause: 'Most software treats the original camera as the safe default. Here it is the danger.',
      fix: 'The real camera is never written to the virtual one, for any reason. Nothing is sent until the first complete character frame. If a frame cannot be fully covered, the worker repeats the last good one, frozen and blurred, like a weak connection.',
      before: 'On error, show the camera',
      after: 'On error, freeze the character',
    },
    {
      title: 'One forgotten GPU could empty the account',
      problem: 'A rented GPU charges by the minute, whether or not anyone is using it.',
      cause: 'Crashes, closed laptops and human memory. I did not want to depend on any of them.',
      fix: 'There are three independent guards. The worker ends itself 60 seconds after the last call. Every machine is created with a hard deadline. And a scheduled job sweeps for overdue machines every 15 minutes.',
    },
  ],
  answers: [
    {
      question: 'How do you prevent misuse of someone’s face or voice?',
      answer:
        'A voice needs a signed consent record before it can be used. A real person’s likeness needs that person’s own approval through a one-time link, and always carries a visible “AI character” mark. If they withdraw, a live stream ends within about a minute.',
    },
    {
      question: 'What was hardest about the project overall?',
      answer:
        'That three separate systems, a laptop, a dashboard and a GPU, must trust each other for a short time and no longer. Each session gets a signed pass that names exactly what it may do, and then expires.',
    },
  ],
  standing:
    'The dashboard is running, and both engines are tested with the real models on every change. The Windows installer and longer live GPU testing come next.',
  screens: [
    {
      file: 'phone',
      alt: 'The Call Time desktop control panel',
      caption: 'The creator’s whole app: choose a camera, press Start',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'characters',
      alt: 'Three illustrated characters from the free mode',
      caption: 'Characters from the free mode, which needs no GPU',
      frame: 'plain',
      width: 1440,
      height: 360,
    },
    {
      file: 'dashboard',
      alt: 'The dashboard sign-in page',
      caption: 'The dashboard, behind a password and an authenticator code',
      frame: 'desktop',
      width: 1200,
      height: 760,
    },
  ],
  filmCaption: 'What the creator and the agency each see.',
};
