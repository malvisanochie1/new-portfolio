import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
  { ignores: ['archive/**', '.next/**', 'next-env.d.ts'] },
  ...nextVitals,
  ...nextTypescript,
  {
    // The entrance still needs a different crop per screen shape, which next/image cannot express.
    files: ['src/features/journey/Journey.tsx'],
    rules: { '@next/next/no-img-element': 'off' },
  },
];

export default config;
