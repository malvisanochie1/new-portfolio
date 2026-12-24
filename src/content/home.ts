export const highlights = [
  {
    slug: 'call-time',
    challenge: 1,
    result: 'Lips and voice arrive together, with no lost frames.',
  },
  { slug: 'asambodo', challenge: 0, result: 'Hiring software reads every name whole again.' },
  { slug: 'letsfly', challenge: 0, result: 'You can talk over a loudspeaker, like a normal call.' },
  { slug: 'recapsom', challenge: 0, result: 'Every shot comes from the moment being described.' },
  { slug: 'welcheq', challenge: 0, result: 'New members land on a welcome, not a white page.' },
  { slug: 'selit', challenge: 0, result: '52 tests prove a modified app cannot skip the rules.' },
] as const;

export const approach = [
  {
    title: 'I start with the person, not the stack',
    body: 'Asambodo exists because I could not make my own CV. When I know who is stuck and why, most technical choices become obvious.',
  },
  {
    title: 'I put rules where they cannot be skipped',
    body: 'Prices are worked out on the server. Permissions live in the database. A screen is for helping people, not for security.',
  },
  {
    title: 'I plan for the bad day',
    body: 'Lost signal, a restarted server, a forgotten machine that costs money. I decide what should happen before it does.',
  },
  {
    title: 'I test the thing people will use',
    body: 'That means a real phone, a real PDF read by a machine, and a real database in the test run.',
  },
] as const;

export const toolkit = [
  { area: 'Web', tools: 'TypeScript, React, Next.js, Tailwind CSS, Three.js' },
  { area: 'Backend', tools: 'Node.js, Express, Hono, Python, FastAPI' },
  { area: 'Data', tools: 'PostgreSQL, Supabase, Prisma, Drizzle' },
  { area: 'Mobile', tools: 'React Native and Expo, the side I am growing now' },
  { area: 'Running it', tools: 'Vercel, Cloudflare Workers, Docker, GitHub Actions' },
] as const;

export const background = [
  {
    period: '2024 to 2026',
    title:
      'Higher National Diploma, Software and Web Development, Delta State Polytechnic, Nigeria',
  },
  { period: '2024 to now', title: 'Front end developer, Queek development team' },
  { period: '2022 to 2024', title: 'Frontend UI Developer, Woketiqs Nigeria' },
  {
    period: '2021 to 2023',
    title: 'National Diploma, Computer Science, Delta State Polytechnic, Nigeria',
  },
] as const;
