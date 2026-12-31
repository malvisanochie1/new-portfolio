import type { Project } from '../project.types';

export const asambodo: Project = {
  slug: 'asambodo',
  name: 'Asambodo',
  tagline: 'A free CV builder you can simply talk to.',
  summary:
    'Say what you have done, in your own words. Asambodo asks what is missing, writes the CV and never invents a fact.',
  kind: 'Web app',
  year: '2026',
  status: 'Live',
  role: 'Design, frontend and backend',
  platforms: 'Web, phone to desktop',
  accent: '#14B383',
  device: 'talk',
  links: [{ label: 'Open Asambodo', href: 'https://asambodo.vercel.app' }],
  brief:
    'I needed a CV and could not find a clean, free builder, and a friend had the same problem. So I built one that interviews you like the person at a cyber café would, then writes the CV from your own facts. It has 300 designs, exports PDF and Word, and checks in code that nothing was made up.',
  problem: [
    'I was trying to make my own CV. Every site that looked good asked for money at the download button, and the free ones looked free. A friend was looking for one too, and could not find it either.',
    'Many people who need a CV are not technical at all. They walk into a cyber café, describe themselves out loud, and pay someone to type it up. The hard part was never the typing. It was knowing what to say and how to structure it.',
  ],
  overview: [
    'Asambodo replaces the cyber café. You talk, type, or upload an old CV, in any order. It asks up to five follow-up questions about what you left out, such as dates or years of experience, and you can skip any of them. Then it writes the CV.',
    'You choose from 300 designs with a live preview, edit any line on the page, tailor the CV to a specific job advert, and download it. The person always has the last word before anything is printed.',
  ],
  features: [
    {
      title: 'Build by talking',
      body: 'Record up to ten minutes. Speech becomes text, the text becomes a structured CV, and gaps become questions instead of guesses.',
    },
    {
      title: 'Tailor to a job',
      body: 'Paste a messy job page and get a rewritten CV, the keywords you match, the ones you are missing, and a cover letter.',
    },
    {
      title: '300 designs',
      body: 'Marked as either safe for hiring software or creative, so nobody picks a beautiful layout that a machine cannot read.',
    },
    {
      title: 'Edit on the page itself',
      body: 'Double-click any text to change it. Drag jobs, bullets, sections and columns. What you see is the document that prints.',
    },
    {
      title: 'Take it anywhere',
      body: 'PDF by default, plus an editable Word file, plain text for job portals, and a backup you can open again later.',
    },
    {
      title: 'Owner dashboard',
      body: 'Visitors, downloads, theme, landing copy and template order, all changed without touching code.',
    },
  ],
  flow: [
    { title: 'Talk, type or upload', body: 'The story is saved on the device as you go.' },
    { title: 'Answer what is missing', body: 'Up to five questions, all optional.' },
    { title: 'The CV is written', body: 'Only from what you said.' },
    { title: 'Code checks every fact', body: 'Anything that cannot be traced is removed.' },
    { title: 'Choose, edit, download', body: 'You review it before it prints.' },
  ],
  decisions: [
    {
      chose: 'A conversation',
      over: 'A long form',
      why: 'People freeze in front of empty boxes. They do not freeze when someone asks what they did at their last job.',
    },
    {
      chose: 'The browser’s own print engine',
      over: 'A PDF service on a server',
      why: 'The preview and the printed page are the same document, so they cannot disagree. It also costs nothing to run, which is how the product stays free.',
    },
    {
      chose: 'A check written in code',
      over: 'Trusting the prompt',
      why: 'Instructions reduce invented facts but do not guarantee anything. A CV with a false job on it can cost someone a career.',
    },
    {
      chose: 'One trial, then your own free key',
      over: 'A subscription',
      why: 'I promised it would be free. Connecting a free key takes about two minutes and removes the running cost.',
    },
  ],
  stack: [
    {
      name: 'Next.js 16 and React 19',
      role: 'Web app',
      why: 'Fast public pages that search engines can read, and an interactive editor, in one codebase.',
    },
    {
      name: 'Hono on Cloudflare Workers',
      role: 'API',
      why: 'Starts instantly, runs close to users and has a generous free tier. The API is small, so it did not need a full server.',
    },
    {
      name: 'Supabase Postgres',
      role: 'Database and sign-in',
      why: 'Row-level security means the database itself refuses to show one person another person’s CV.',
    },
    {
      name: 'Zod, shared as a package',
      role: 'CV schema',
      why: 'The app and the API validate against the same definition of a CV, so they cannot drift apart.',
    },
    {
      name: 'Zustand',
      role: 'Editor state',
      why: 'Light, and simple to save to the device so a draft survives a closed tab.',
    },
    {
      name: 'Groq and Gemini',
      role: 'Speech and writing',
      why: 'Both have free tiers that users can bring themselves. One client speaks to both, so either can be swapped.',
    },
  ],
  challenges: [
    {
      title: 'The premium look was breaking people’s names',
      problem:
        'I found that widely spaced capitals are what make expensive CV templates look expensive. When I added that spacing, the page looked right, but the PDF text came apart. One test name was read back as “oluw aseun”.',
      cause:
        'Large companies run CVs through hiring software before a person sees them. That software reads the hidden text in the PDF, and it treated the gaps between letters as spaces between words. A good candidate could be filtered out because my template split their name.',
      fix: 'I capped the spacing at a level that never splits, turned off kerning on very large names, and generated wide versions of the fonts, so the letters look spaced while the text stays whole. Then I added a check that exports every template and reads the text back, so it cannot return unnoticed.',
      before: 'CHUKWU EMEKA',
      after: 'CHUKWUEMEKA',
    },
    {
      title: 'Stopping the writer from inventing a career',
      problem:
        'A language model wants to be helpful. Left alone, it will happily add a skill, round up a number or suggest a tool you never used.',
      cause: 'A prompt is a request, not a rule. Sometimes the model ignores it.',
      fix: 'There are three layers. The prompt forbids invention and asks questions instead. Then a guard in the API compares the result with what the person actually said, and strips numbers, links, skills, languages and contact details it cannot trace. Finally, the person reviews and edits everything before it prints.',
      before: 'The model decides what is true',
      after: 'Your own words decide what is true',
    },
    {
      title: 'Three hundred designs that are really different',
      problem:
        'It is easy to claim 300 templates by changing the colour of ten. I wanted every pair to be visibly different.',
      cause: 'Nobody can compare nearly 45,000 pairs by eye.',
      fix: 'I built a template engine from structures, themes and parts, then an automatic look-alike check that scores every pair and fails the build if two are too close. It had one flaw: broken pages score as very different. So I still review the full contact sheet by eye before a design goes in.',
    },
  ],
  answers: [
    {
      question: 'How is this different from Canva?',
      answer:
        'Canva gives you a design and leaves you to write it. Asambodo starts with the writing, which is where most people are stuck, and every ATS-safe design is tested for how hiring software reads it.',
    },
    {
      question: 'What would you improve next?',
      answer:
        'Tailoring from an uploaded file currently makes two AI requests. I would merge them into one, so it is faster and uses less of the free allowance.',
    },
  ],
  standing: 'Live and free to use, with 300 designs in the gallery.',
  screens: [
    {
      file: 'gallery',
      alt: 'A wall of different CV designs from Asambodo',
      caption: 'A few of the 300 designs, each checked against every other',
      frame: 'plain',
      width: 1440,
      height: 1004,
    },
    {
      file: 'builder',
      alt: 'The CV editor with the live page beside it',
      caption: 'The editor, with the exact page that will print',
      frame: 'desktop',
      width: 1440,
      height: 900,
    },
    {
      file: 'home',
      alt: 'The Asambodo home page',
      caption: 'The home page',
      frame: 'desktop',
      width: 1440,
      height: 900,
    },
    {
      file: 'talk',
      alt: 'Telling Asambodo about yourself on a phone',
      caption: 'Tell it about yourself, out loud or in writing',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'tailor',
      alt: 'Tailoring a CV to a job on a phone',
      caption: 'Tailoring a CV to a job',
      frame: 'phone',
      width: 600,
      height: 1298,
    },
  ],
  filmCaption: 'From your own words to a finished, tailored CV.',
};
