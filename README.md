<div align="center">

<img src="src/app/icon.svg" width="72" alt="" />

# Chisom Malvis, portfolio

**Thirteen projects, each told in full: the problem, the decisions, what broke and how it was fixed.**

![Next.js](https://img.shields.io/badge/Next.js-16-0C1424)
![React](https://img.shields.io/badge/React-19-0C1424)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-0C1424)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-0C1424)
![Version](https://img.shields.io/badge/version-2.0.0-0FA37F)

<img src="docs/screenshots/walk.webp" width="860" alt="The walk, stopped at Asambodo" />

</div>

## About

A portfolio for people who want to know how something was built, not only how it looks. Visitors can walk through six projects in a calm 3D space, or go straight to the full list.

## Features

|                                                                               |                                                                                                                                      |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| <img src="docs/screenshots/home.webp" width="420" alt="The entrance" />       | **A walk through the work.** Scrolling moves the camera from project to project. The light takes on each project's colour.           |
| <img src="docs/screenshots/case-study.webp" width="420" alt="A case study" /> | **Case studies that answer the interview.** Problem, features, decisions, tools, challenges and fixes, in the same order every time. |

- **A film for every project**, silent and looping, loaded only when it is on screen.
- **Light by default.** The 3D scene loads after the page is readable and lowers its resolution on slower devices.
- **Works without motion or WebGL.** Visitors who prefer less motion get a still entrance and every project below it.

## Tech stack

| Layer   | Technology                                                   |
| ------- | ------------------------------------------------------------ |
| Site    | Next.js 16 (App Router, fully static), React 19, TypeScript  |
| 3D      | Three.js, with geometry built in code                        |
| Styling | Tailwind CSS 4, Funnel Display and Funnel Sans (self-hosted) |
| Hosting | Vercel                                                       |

## Project structure

```text
src/
├── app/                  routes, metadata and global styles
├── components/           shared layout and interface pieces
├── config/               name, links and contact details
├── content/              every word about every project, typed
└── features/
    ├── journey/          the 3D walk
    ├── home/             project list, problems solved, about
    └── case-study/       the project pages
public/projects/          screenshots and films, one folder per project
archive/original-design/  the first version of this site, kept for reference
```

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command         | What it does               |
| --------------- | -------------------------- |
| `npm run build` | Production build           |
| `npm run check` | Types, lint and formatting |

## Adding a project

1. Copy a file in `src/content/projects/` and fill in every field.
2. Add its screenshots, `film.mp4`, `poster.webp` and `share.jpg` to `public/projects/<slug>/`.
3. Add it to the list in `src/content/projects/index.ts`.
