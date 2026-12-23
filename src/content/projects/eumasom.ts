import type { Project } from '../project.types';

export const eumasom: Project = {
  slug: 'eumasom',
  name: 'Eumasom',
  tagline: 'Show a business its website before selling it one.',
  summary:
    'An engine that turns a few photos of a small business into a finished sample website and a short film, by itself.',
  kind: 'Automation and website engine',
  year: '2026',
  status: 'In use',
  role: 'Engine, templates, dashboard and brand',
  platforms: 'Runs in the cloud',
  accent: '#C08A2B',
  device: 'second-design',
  links: [{ label: 'Read the engine code', href: 'https://github.com/malvisanochie1/eumasom' }],
  brief:
    'Small businesses hear many promises about websites. Eumasom shows them one, already made from their own photos. The engine checks and enhances the pictures, picks readable colours, builds the page and films it, without anyone opening a design tool.',
  problem: [
    'A boutique or guest house with a busy Instagram often has no website. They have been promised one before, so another promise is easy to ignore.',
    'Making a real sample for each of them by hand would take days, and most would say no.',
  ],
  overview: [
    'Eumasom takes a handful of photos and produces a complete sample site, with a link that previews nicely in a chat and a 24-second film of the site being used. It runs on a schedule in the cloud.',
    'A dashboard shows every sample, lets me change its design with a live preview, and prepares the message to send.',
  ],
  features: [
    {
      title: 'Honest photo repair',
      body: 'White balance, contrast and careful upscaling. Nothing in the picture is invented.',
    },
    {
      title: 'Colours that stay readable',
      body: 'The palette comes from the best photos, then text contrast is worked out, not guessed.',
    },
    {
      title: 'Many designs, one engine',
      body: 'Layouts for stays, fashion, hair, skincare and food, all from the same data.',
    },
    {
      title: 'A film of every site',
      body: 'The page is captured while it is being used, then edited into a vertical film.',
    },
  ],
  flow: [
    { title: 'Photos arrive', body: 'A job lands in the queue.' },
    { title: 'Checked and enhanced', body: 'Blurry and duplicate photos are dropped.' },
    { title: 'The page is built', body: 'Colours, layout and copy.' },
    { title: 'The site is filmed', body: 'A browser uses it while it records.' },
    { title: 'Published together', body: 'One release, with link previews.' },
  ],
  decisions: [
    {
      chose: 'Plain static pages',
      over: 'A server for each site',
      why: 'They load instantly, cost nothing to host and cannot be brought down by traffic.',
    },
    {
      chose: 'Rules that forbid invented facts',
      over: 'Filling gaps with nice words',
      why: 'A sample with a made-up review or price would destroy the trust it exists to build.',
    },
    {
      chose: 'Scheduled cloud jobs',
      over: 'A machine that is always on',
      why: 'Work arrives in bursts. The heavy job only starts when something is waiting.',
    },
  ],
  stack: [
    {
      name: 'Python and OpenCV',
      role: 'Photo checking and repair',
      why: 'Proven tools for measuring blur, exposure and similarity.',
    },
    {
      name: 'TypeScript and esbuild',
      role: 'Website templates',
      why: 'Typed templates that build in seconds and output plain HTML.',
    },
    {
      name: 'Playwright and FFmpeg',
      role: 'Filming',
      why: 'A real browser uses the real page, so the film never shows something the site cannot do.',
    },
    {
      name: 'Firebase Hosting',
      role: 'Publishing',
      why: 'Many small sites, released together, on a free plan.',
    },
    {
      name: 'Supabase',
      role: 'Dashboard data and scheduled tasks',
      why: 'Database, sign-in and small server functions in one place.',
    },
  ],
  challenges: [
    {
      title: 'Popular samples could take the whole system down',
      problem:
        'Storage allows a fixed number of free downloads a day. Once that was used up, every read failed until the next day.',
      cause:
        'Photos on the sample pages were being served from the same storage the engine itself depends on.',
      fix: 'Photos are now published beside each page, on hosting made for visitors. Viewing a sample no longer touches storage at all.',
      before: 'Every visitor used the allowance',
      after: 'Visitors never touch it',
    },
    {
      title: 'Changed designs that looked unchanged',
      problem: 'After a design update, some people still saw the old styles.',
      cause:
        'Browsers were keeping an old copy of the style file, because its name had not changed.',
      fix: 'Every style and script now carries a fingerprint of its own contents in the link. If the file changes, the link changes. A test makes sure of it.',
    },
    {
      title: 'Hero photos with prices written across them',
      problem:
        'Shops often post pictures with text and prices on them. One of those as the main photo made the whole site look cheap.',
      cause: 'The engine ranked photos by sharpness, and text is very sharp.',
      fix: 'Photos are now marked clean or not, and main spots can only use clean ones. Food designs go further and pick the dish that cuts out best from its background.',
    },
  ],
  answers: [
    {
      question: 'Is anything sent automatically?',
      answer:
        'No. The engine prepares the sample and the message, but a person reads it and presses send.',
    },
  ],
  standing: 'Running on a schedule, with new designs added regularly.',
  screens: [
    {
      file: 'sample-site',
      alt: 'A generated sample website',
      caption: 'A generated sample website',
      frame: 'desktop',
      width: 1600,
      height: 1007,
    },
    {
      file: 'second-design',
      alt: 'The same business in another of the engine’s designs',
      caption: 'The same photos in another design',
      frame: 'desktop',
      width: 1600,
      height: 1007,
    },
    {
      file: 'film-frames',
      alt: 'Frames from a generated film',
      caption: 'Frames from a generated film',
      frame: 'plain',
      width: 1198,
      height: 413,
    },
  ],
  filmCaption: 'A sample site, and the film the engine makes of it.',
};
