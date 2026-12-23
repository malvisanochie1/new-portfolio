export const SECTIONS = [
  { id: 'problem', label: 'The problem' },
  { id: 'overview', label: 'What it is' },
  { id: 'screens', label: 'See it' },
  { id: 'features', label: 'What it does' },
  { id: 'flow', label: 'How it works' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'stack', label: 'Tools and why' },
  { id: 'challenges', label: 'What broke' },
  { id: 'answers', label: 'Questions' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];
