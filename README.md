# Ninson Dobiyas — portfolio

Next.js 16, React 19, TypeScript and GSAP ScrollTrigger. A recruiter-focused portfolio with a single midnight navy, slate and electric blue theme.

## Run locally

Run `npm install` then `npm run dev`. Preview: http://127.0.0.1:3000

For production, run `npm run build` then `npm start`.

## Included

- Portrait-led hero, masked name entrance and scroll parallax.
- Scroll-revealed introduction, four layered featured projects and seven gallery projects.
- Gallery filters, native project dialogs, skills accordions and mobile navigation.
- Supplied live website links, CV, email, GitHub and LinkedIn.
- Experience based on the updated CV. Job-oriented copy with restrained personality.
- Manual motion control and reduced-motion preference support.

## Edit

- Project content and URLs: `lib/projects.ts`.
- Layout and GSAP animations: `components/Portfolio.tsx`.
- Placeholder illustrations: `components/ProjectVisual.tsx`.
- Theme, typography and responsive layout: `app/globals.css`.
- SEO: `app/layout.tsx`.
- Portrait and CV: `public/assets/`.
- Replacing media: `docs/media-guide.md`.
- Portrait edit prompt and theme: `docs/portrait-and-theme.md`.

Previous static prototypes are retained in `dist/` and `out/` for reference. The current application uses the root Next.js project; those older folders are not served by the current development or production scripts.

## Validation

Production build and TypeScript checks passed. Browser verification covered desktop and 390px mobile layouts, hero imagery, scroll-linked transforms, four featured and seven gallery entries, filters (six websites / one exploration), modal opening and Escape/focus return, mobile navigation, skills expansion, motion toggle and supplied link destinations. Placeholder project artwork is labeled explicitly; screenshots and recordings are pending. This is a local preview, with no hosting deployment performed.
