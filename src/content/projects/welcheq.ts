import type { Project } from '../project.types';

export const welcheq: Project = {
  slug: 'welcheq',
  name: 'Welcheq',
  tagline: 'Know that the care you arranged is really happening.',
  summary:
    'Families far from an ageing parent see every caregiver visit, checked at the door, with one shared health record.',
  kind: 'Android, iOS and web app',
  year: '2026',
  status: 'Live demo, preparing for launch',
  role: 'Design, app, API and database',
  platforms: 'Android, iOS and desktop web',
  accent: '#1E9DB3',
  device: 'patient',
  links: [
    { label: 'Open Welcheq', href: 'https://welcheq-web.onrender.com' },
    { label: 'Read the code', href: 'https://github.com/malvisanochie1/Welcheq' },
  ],
  brief:
    'When you pay someone to care for your mother in another city, you mostly have to take their word for it. Welcheq checks that the caregiver is actually at the home, records what was done, and tells the family. It works without internet at the door, and gives doctors the health record in the format hospitals use.',
  problem: [
    'Many families arrange care for a parent from another city or another country. They pay every month and call to ask how it went, but they cannot see whether the caregiver came, stayed or did what was agreed.',
    'Asking the parent is not enough either. Memory can be unreliable, and a parent may not want to get anyone in trouble. The health details that matter are usually split between a notebook, a phone and somebody’s head.',
  ],
  overview: [
    'The family registers their loved one and sets a daily routine. The caregiver can only check in at the patient’s home, then follows the routine as a checklist and writes a short report. The family sees each visit and is told when one is late, missed or worrying.',
    'Everyone on the care team shares one conversation and one health record, and every entry shows who wrote it.',
  ],
  features: [
    {
      title: 'Attendance checked at the door',
      body: 'Check-in only works at the patient’s home. Families can also ask for a selfie, a rotating code shown in the house, or a surprise check.',
    },
    {
      title: 'Works without signal',
      body: 'A check-in made offline is kept on the phone, selfie included, and sent when the connection returns.',
    },
    {
      title: 'A daily call that compares notes',
      body: 'The family phones the patient and taps through a few questions. The app shows where the answers and the caregiver’s record disagree.',
    },
    {
      title: 'One health record',
      body: 'Allergies first, then medicines, conditions, readings and document photos. Stopped medicines stay as history.',
    },
    {
      title: 'Ready for a doctor',
      body: 'The record exports as FHIR R4 with standard codes, the format hospital systems use to exchange data.',
    },
    {
      title: 'Easy on older eyes',
      body: 'Larger text, high contrast, night mode, and spacing that helps people with dyslexia.',
    },
  ],
  flow: [
    { title: 'Set the routine', body: 'The family lists what should happen each day.' },
    { title: 'Check in at the home', body: 'Location, and a selfie or code if asked for.' },
    { title: 'Do and record', body: 'Tasks ticked, readings and notes added.' },
    { title: 'The family is told', body: 'Arrivals, reports, and anything late or missed.' },
    { title: 'Call and compare', body: 'A short call confirms the picture.' },
  ],
  decisions: [
    {
      chose: 'Several kinds of proof',
      over: 'Only GPS',
      why: 'A location can be faked. A rotating code inside the house or a surprise check is much harder to fake, and each family picks how strict to be.',
    },
    {
      chose: 'Offline first at the door',
      over: 'Requiring a connection',
      why: 'Signal is weakest exactly where it matters. A caregiver should never be marked absent because the network was.',
    },
    {
      chose: 'Showing a mismatch, not an accusation',
      over: 'Declaring someone dishonest',
      why: 'The app reminds families that memory can be unreliable, and “not sure” never counts against anyone.',
    },
    {
      chose: 'One codebase for three platforms',
      over: 'Separate web and phone apps',
      why: 'A family uses a laptop at work and a phone at night. One codebase keeps both equal, and I can maintain it.',
    },
  ],
  stack: [
    {
      name: 'Expo and React Native',
      role: 'Android, iOS and web app',
      why: 'One TypeScript codebase for all three, with access to the camera, location and secure storage.',
    },
    {
      name: 'Express 5 and Zod',
      role: 'API',
      why: 'Every request is checked against a schema before any logic runs. The app uses the same schemas.',
    },
    {
      name: 'PostgreSQL with Prisma',
      role: 'Database',
      why: 'Visits, tasks, people and permissions are deeply related, which is what a relational database is for.',
    },
    {
      name: 'Supabase Auth',
      role: 'Sign-in',
      why: 'I did not want to write password handling for health data. Tokens live in the phone’s secure keystore.',
    },
    {
      name: 'TanStack Query',
      role: 'Server data in the app',
      why: 'It handles caching, retries and refreshing, which matters on slow connections.',
    },
    {
      name: 'Vitest and Supertest',
      role: 'Tests',
      why: 'Permission rules are tested through the real API, because a mistake there exposes someone’s health record.',
    },
  ],
  challenges: [
    {
      title: 'New members were met by a blank screen',
      problem:
        'Right after signing up, the app went white and stayed white. The account had been created, but nothing appeared.',
      cause:
        'A new account has no profile yet, and the API answered “not found”. The app treated that as an error, so each screen fetched again, reset itself to loading and unmounted the navigation. It was a loop.',
      fix: 'Having no profile yet is now a normal answer, not an error. The API returns an empty result, and the app goes straight to profile setup. I also stopped fetching the profile again right after creating it.',
      before: 'Sign up, then nothing',
      after: 'Sign up, then “tell us who you are”',
    },
    {
      title: 'The first visit of the day took too long',
      problem:
        'The first person to open the app after a quiet period waited a long time with no explanation.',
      cause: 'The API runs on a free server that goes to sleep when nobody uses it.',
      fix: 'The app now wakes the server the moment it opens, before you sign in. A scheduled check keeps it awake, and if it is still slow, the loading screen says so in plain words.',
    },
    {
      title: 'A public demo that strangers cannot spoil',
      problem:
        'I wanted anyone to try the app with one tap, without an account. But one visitor’s changes would be the next visitor’s first impression.',
      cause: 'A shared account is normally a shared mess.',
      fix: 'The demo account is read-only, and that is enforced on the server. Its two weeks of made-up care history are rebuilt around today’s date at most once a day, so it always looks current.',
    },
    {
      title: 'People stuck on an error they could not leave',
      problem:
        'When the server rejected an old session, the app showed an error screen with no way out.',
      cause:
        'The app assumed a failed request was temporary. An expired session never fixes itself.',
      fix: 'A rejected session now returns the person to sign-in. The server logs the reason, but never the token itself.',
    },
  ],
  answers: [
    {
      question: 'How do you protect health data?',
      answer:
        'Access is decided per patient, on the server, for every request. Documents go to private storage, removals are written to an audit log, and deleting an account removes the person’s details, records and photos.',
    },
    {
      question: 'What would you do before real families use it?',
      answer:
        'I keep a written launch checklist in the repository. It includes switching email confirmation back on, adding push notifications and deleting all the test data.',
    },
  ],
  standing:
    'The web app and demo are open to try. I am working through the launch checklist before inviting real families.',
  screens: [
    {
      file: 'overview',
      alt: 'The Welcheq overview on a desktop',
      caption: 'Every patient at a glance, on the desktop web app',
      frame: 'desktop',
      width: 1440,
      height: 900,
    },
    {
      file: 'patient',
      alt: 'A patient page on a phone',
      caption: 'A patient’s page',
      frame: 'phone',
      width: 390,
      height: 844,
    },
    {
      file: 'health-record',
      alt: 'The shared health record',
      caption: 'The health record, allergies first',
      frame: 'phone',
      width: 390,
      height: 844,
    },
    {
      file: 'messages',
      alt: 'Care team messages',
      caption: 'One conversation for the whole care team',
      frame: 'phone',
      width: 390,
      height: 844,
    },
    {
      file: 'caregiver',
      alt: 'A caregiver’s track record',
      caption: 'A caregiver’s last 90 days',
      frame: 'phone',
      width: 390,
      height: 844,
    },
    {
      file: 'night-mode',
      alt: 'Night mode',
      caption: 'Night mode',
      frame: 'phone',
      width: 390,
      height: 844,
    },
  ],
  filmCaption: 'A family’s view of care, from overview to health record. Shown with sample data.',
};
