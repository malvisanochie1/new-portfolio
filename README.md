<div align="center">

<img src="src/app/icon.svg" width="72" alt="" />

# Chisom Malvis, portfolio

**Thirteen projects, each told in full: the problem, the decisions, what broke and how it was fixed.**

![Next.js](https://img.shields.io/badge/Next.js-16-141517)
![React](https://img.shields.io/badge/React-19-141517)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-141517)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-141517)
![Version](https://img.shields.io/badge/version-3.0.0-4C7DFF)

<img src="docs/screenshots/home.webp" width="860" alt="The opening: a phone inside a glass world, with the Malvis wordmark behind it" />

</div>

## About

A portfolio for people who want to know how something was built, not only how it looks. The site is about full stack work, so it opens with a full stack: one device that comes apart into its layers as you scroll, then becomes each project in turn.

## Features

|                                                                                    |                                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/apart.webp" width="420" alt="The device taken apart" /> | **A device that opens.** Scrolling separates the screen, interface, rules, data and machine, then puts them back together as the next project.                                                  |
| <img src="docs/screenshots/case-study.webp" width="420" alt="A case study" />      | **Case studies that answer the interview.** Each device opens to show the real tools behind it. Below are the problem, features, decisions, challenges and fixes, in the same order every time. |

- **A film for every project**, silent and looping, loaded only when it is on screen.
- **Light by default.** The 3D scene loads after the page is readable and lowers its resolution on slower devices.
- **Works without motion or WebGL.** Visitors who prefer less motion get the same scenes without movement, and older browsers get flat screens.

## Tech stack

| Layer   | Technology                                                  |
| ------- | ----------------------------------------------------------- |
| Site    | Next.js 16 (App Router, fully static), React 19, TypeScript |
| 3D      | Three.js, with every shape and engraving drawn in code      |
| Styling | Tailwind CSS 4, Instrument Sans (self-hosted)               |
| Scroll  | Lenis, for mouse and trackpad only                          |
| Hosting | Vercel                                                      |

## Project structure

```text
src/
├── app/                  routes, metadata and global styles
├── components/           shared layout and interface pieces
├── config/               name, links and contact details
├── content/              every word about every project, typed
└── features/
    ├── stack/            the 3D device and how scrolling moves it
    ├── home/             opening scene, project list, problems solved, about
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

1. Copy a file in `src/content/projects/` and fill in every field. `device` is the screenshot shown on the 3D device.
2. Add its screenshots, `film.mp4`, `poster.webp` and `share.jpg` to `public/projects/<slug>/`.
3. Add it to the list in `src/content/projects/index.ts`.
