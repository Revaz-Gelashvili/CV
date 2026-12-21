# Revaz Gelashvili — CV / Portfolio

[![CI](https://github.com/Revaz-Gelashvili/CV/actions/workflows/ci.yml/badge.svg)](https://github.com/Revaz-Gelashvili/CV/actions/workflows/ci.yml)

Personal portfolio of a full-stack developer. Live: **https://revaz-gelashvili.github.io/CV/**

![Preview](public/og-image.jpg)

## Stack

| Area    | Tools                                                                    |
| ------- | ------------------------------------------------------------------------ |
| UI      | React 19, TypeScript (strict), React Router 7                            |
| Styling | Tailwind CSS 4 (design tokens in `@theme`), Sass for complex effects     |
| i18n    | i18next — English, Russian, Georgian, with type-checked translation keys |
| Tooling | Vite 7, ESLint (typescript-eslint), Prettier + Tailwind class sorting    |
| Testing | Vitest, Testing Library, jsdom                                           |
| CI      | GitHub Actions: lint → format → typecheck → tests → build                |

## Features

- Responsive from 320 px phones to 4K screens; no horizontal scroll
- Command palette (<kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd>): jump to sections, switch language, open profiles
- Three languages; the choice is remembered, browser language is detected on first visit
- Scroll-reveal animations, pointer-following spotlight cards, native scroll-driven progress bar (with JS fallback)
- Accessibility: semantic landmarks, skip link, keyboard navigation, focus management in dialogs,
  ARIA for menus/progress bars, `prefers-reduced-motion` support
- Performance: WebP images (≈ 4 MB → ≈ 0.3 MB), lazy loading, vendor chunk splitting, no animation libraries
- SEO: meta description, Open Graph / Twitter card, JSON-LD `Person` schema, canonical URL

## Project structure

```
src/
├── components/
│   ├── layout/     # Header, MobileMenu, CommandPalette, Footer, Background, ScrollProgress
│   ├── sections/   # Hero, TechMarquee, Projects, Skills, About, Contact
│   └── ui/         # Reusable pieces: ProjectCard, CodeWindow, Reveal, Icons, …
├── data/           # Typed content: projects, skills, profile, navigation
├── hooks/          # useInView, useActiveSection, useScrollLock, useModHotkey, …
├── i18n/           # i18next setup, language hook, locale JSON files
├── lib/            # Small pure helpers (+ unit tests)
├── pages/          # Home, NotFound
├── styles/         # Tailwind theme, Sass effects, fonts
└── test/           # Test setup and render helpers
```

Content lives in `src/data/*` and `src/i18n/locales/*`; adding a project means one entry in
`projects.ts` plus its title/description in each locale (a test checks that all locales match).

## Scripts

```bash
npm install
npm run dev          # dev server
npm run check        # lint + format check + typecheck + tests
npm run build        # production build to dist/
npm run deploy       # build and publish dist/ to GitHub Pages (gh-pages branch)
```

Requires Node.js ≥ 20.19.
