import type { Project } from '../project.types';

export const recapsom: Project = {
  slug: 'recapsom',
  name: 'Recapsom',
  tagline: 'One film in, several finished recap videos out.',
  summary:
    'A studio on your phone. It studies a film once, writes and narrates several recaps, and edits them so the picture matches every sentence.',
  kind: 'Video pipeline and app',
  year: '2026',
  status: 'In use',
  role: 'Pipeline, app and automation',
  platforms: 'Android, web and Telegram',
  accent: '#E39A1F',
  device: 'studio',
  links: [
    { label: 'Open Recapsom', href: 'https://recapsom.expo.app' },
    { label: 'Read the app code', href: 'https://github.com/malvisanochie1/Recapsom' },
  ],
  brief:
    'Making one film recap by hand means watching, writing, recording, cutting and captioning. Recapsom does that work in the cloud and sends back finished videos in three shapes. The difficult part was making the footage show exactly what the narrator is saying at that moment.',
  problem: [
    'A good recap takes a long time. You watch the film, find the story, write a script, record it, find footage for every line, add captions, then do it again in a tall format for phones.',
    'Tools that automate this usually place random clips under a voice. You notice within seconds that the picture and the words have nothing to do with each other.',
  ],
  overview: [
    'You add a film you have the right to use, choose the length, language and voice, and close the app. A pipeline in the cloud studies every shot and line of dialogue once, then writes several recaps, each built around a different lesson.',
    'Each recap comes back as a wide video, a full tall video and a three-minute tall version, with captions, sound effects, a thumbnail and the text for posting.',
  ],
  features: [
    {
      title: 'Studied once, used many times',
      body: 'The shots, dialogue and notes are saved, so a second recap from the same film skips the slowest step.',
    },
    {
      title: 'The picture follows the words',
      body: 'Every part of the script names the exact moment it describes, and footage can only come from there.',
    },
    {
      title: 'A camera that moves with the story',
      body: 'Slow pushes and pans glide towards whatever the narration is talking about.',
    },
    {
      title: 'Captions that keep time',
      body: 'Two or three words at a time, with the spoken word lighting up.',
    },
    {
      title: 'Several languages and voices',
      body: 'English, Hindi, Spanish and Portuguese, including Nigerian voices, and each voice can be heard before you choose.',
    },
    {
      title: 'Run it from a chat',
      body: 'A Telegram bot starts jobs, reports progress and delivers the finished files.',
    },
  ],
  flow: [
    { title: 'Add a film', body: 'Upload from the phone, resuming if the network drops.' },
    { title: 'Study it once', body: 'Every shot and line is indexed.' },
    { title: 'Write and narrate', body: 'Several scripts, one lesson each.' },
    { title: 'Match and edit', body: 'Footage from the exact scene, then captions and sound.' },
    { title: 'Deliver', body: 'Three formats, ready to post.' },
  ],
  decisions: [
    {
      chose: 'Heavy work in the cloud',
      over: 'Editing on the phone',
      why: 'The phone only starts jobs and plays results, so any phone will do and nobody has to keep the screen on.',
    },
    {
      chose: 'GitHub Actions as the render farm',
      over: 'Renting a server',
      why: 'Jobs are occasional and long. Paying for a server that waits all day made no sense when scheduled runners were free.',
    },
    {
      chose: 'Python for the engine, TypeScript for everything else',
      over: 'One language everywhere',
      why: 'The best video and speech tools are in Python. The app, website and job runners share types in TypeScript.',
    },
    {
      chose: 'Three formats from one edit',
      over: 'Editing each one separately',
      why: 'One clean version is made first, and the others are composed from it, so they never disagree.',
    },
  ],
  stack: [
    {
      name: 'Python and FFmpeg',
      role: 'Video engine',
      why: 'FFmpeg can do every cut, camera move and mix without a visible editor.',
    },
    {
      name: 'Whisper and PySceneDetect',
      role: 'Understanding the film',
      why: 'One gives dialogue with timestamps, the other finds every cut. Together they make a map of the film.',
    },
    {
      name: 'Gemini',
      role: 'Shot notes and scripts',
      why: 'It can look at frames as well as read text, so it knows what is on screen.',
    },
    {
      name: 'Expo and React Native',
      role: 'App and website',
      why: 'One codebase for Android and the web.',
    },
    {
      name: 'Backblaze B2',
      role: 'Private storage',
      why: 'Low-cost storage for large files, with private links that expire.',
    },
    {
      name: 'libsodium',
      role: 'Key protection',
      why: 'People’s own keys are locked on their device with their password before anything is saved.',
    },
  ],
  challenges: [
    {
      title: 'The footage did not match the story',
      problem:
        'A recap can sound good and still look wrong. The narrator describes one moment while the screen shows another.',
      cause:
        'Clips were chosen because they looked related. “Related” is not the same as “this exact moment”.',
      fix: 'Every beat of the script must now name the moment in the film it describes, tied to the film’s own dialogue timestamps. Its shots can only come from that window. If there are too few, the window widens 15 seconds at a time, to a limit of 90.',
      before: 'A clip that looks related',
      after: 'The scene being described',
    },
    {
      title: 'Faster narration broke the timing',
      problem: 'Speeding up the voice made the footage underneath drift out of step.',
      cause: 'The voice was speeding up on its own, while the footage stayed at the film’s speed.',
      fix: 'The whole edit is built in sync at normal speed first. Then the voice and the footage under it are sped up together, by the same amount. Dialogue from the film itself keeps its natural pace.',
    },
    {
      title: 'Captions that would have doubled',
      problem:
        'The tall video is made from the wide one. If both carry captions, every line appears twice.',
      cause: 'Captions are drawn into the picture itself, so they cannot be removed afterwards.',
      fix: 'The engine now keeps a clean version without captions. Each format is composed from that, and gets its own captions once.',
      before: 'Captions on top of captions',
      after: 'One clean source, captioned once',
    },
    {
      title: 'Checking progress used up the free allowance',
      problem: 'The app asked for updates often enough to eat into storage’s free daily reads.',
      cause: 'Each open screen was asking on a timer, whether or not anyone was looking.',
      fix: 'Status is now read sparingly: once for lists, every few minutes for an open job, and never in the background.',
    },
  ],
  answers: [
    {
      question: 'What happens when a long job fails halfway?',
      answer:
        'Each stage saves its result, so a job resumes from where it stopped. The app explains the problem in plain words and offers to continue.',
    },
    {
      question: 'Where do the films come from?',
      answer:
        'From the person using it. The app never fetches copyrighted films, and I test it with public-domain ones such as Night of the Living Dead.',
    },
  ],
  standing: 'In regular use, on Android and on the web, and still improving.',
  screens: [
    {
      file: 'welcome',
      alt: 'The Recapsom welcome screen',
      caption: 'The promise, on one screen',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'setup',
      alt: 'The setup screen',
      caption: 'Each key is checked live as you paste it',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'studio',
      alt: 'The studio screen',
      caption: 'The studio',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
    {
      file: 'recaps',
      alt: 'Finished recaps',
      caption: 'Finished recaps, ready to watch and post',
      frame: 'phone',
      width: 780,
      height: 1688,
    },
  ],
  filmCaption: 'Starting a job and collecting the finished recaps.',
};
