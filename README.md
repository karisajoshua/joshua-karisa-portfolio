# Joshua Karisa — Learning Design Portfolio

A frontend-only portfolio built with React, TypeScript and Vite. No backend, database, analytics or form service is required. Recruiter contact opens the visitor’s email app.

## Run locally

```sh
npm ci
npm run dev
```

Use `npm run build` for the TypeScript check and production build, then `npm run preview` to inspect it. Vercel deploys the production branch, `main`; existing `/work/:slug` rewrites are preserved.

## Design

Manrope headings and Inter body text are self-hosted. Deep Teal `#003D3B`, Eucalyptus `#216557`, Cream `#F8F5EF`, Orange `#E76B19` and Deep Ink `#09242D` retain the established identity. The font licences are included beside the font files.

The homepage includes selected work, an introduction, learning philosophy, ADDIE approach, Learning Lab, toolkit and contact. All four existing case-study routes remain available. The mobile navigation supports keyboard use, Escape, outside dismissal and section links. The three-question activity includes immediate feedback, progress, score and restart. Entrance and hover transitions respect reduced-motion preferences; content remains visible throughout.

## Project evidence

The WebP previews are captures of public pages taken on 7 December 2026:

| Asset | Public source | What it shows |
| --- | --- | --- |
| `barakaz-platform.webp` | https://barakaz.com/ | Marketplace interface, not the internal Academy |
| `barakaz-help.webp` | https://barakaz.com/help | Public task-based support content |
| `shazmeen-courses.webp` | https://www.shazmeenbank.com/courses | Public catalogue, not a signed-in lesson |

Project copy is held in `src/projects.ts`. No learner data, fabricated outcomes, unverified testimonials or simulated client screenshots are included. Zest and SSTC notes retain their evidence status. Internal training samples and measured outcomes can be added when verified. CV and portfolio download links should be added only when those documents are ready for recruiters.

## Verification

The production build and TypeScript checks pass. Browser review covered the desktop homepage, font and image loading, all four case-study routes, mobile menu open/close and Escape, section navigation, and the Learning Lab’s correct/incorrect feedback, locked answers, progression, mixed-result score and restart. Responsive frames at 320, 390, 520, 768 and 1024 CSS pixels showed no horizontal page overflow. The temporary responsive review page is excluded from production.
