# Mohammed Imraan H — Developer Portfolio

Personal developer portfolio website for **Mohammed Imraan H**, built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Lucide icons.

## Features

- **9 Horizontal Left-to-Right Slides** with smooth CSS transitions, previous/next controls, progress bar, section indicator dots, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`), URL hash synchronization, and touch swipe support.
- **Accessible Scroll View Fallback** toggleable from the top navigation bar, plus `prefers-reduced-motion` support and `inert` handling for off-screen slides.
- **Data-Driven Architecture** separating resume content (`src/data/*`) and TypeScript schemas (`src/types/portfolio.ts`) from UI components (`src/components/*`).
- **Responsive Orange & Warm-White Theme** (`#F97316`, `#FFFFFF`, `#FFF7ED`, `#242424`) tested across desktop, laptop, tablet, and mobile viewports.

## Project Structure

```text
src/
├── app/                 # Root layout, metadata, fonts, global Tailwind CSS
├── components/
│   ├── layout/          # Navbar, SlideDeck, SlideControls, Footer
│   ├── sections/        # 9 portfolio slide sections
│   ├── ui/              # Card, Badge, SectionContainer, ResumeDownloadButton
│   └── PortfolioApp.tsx # Client state wrapper connecting navigation and slides
├── data/                # Typed resume-backed content modules
├── hooks/               # useSlideNavigation, useReducedMotion
└── types/               # Portfolio TypeScript interfaces
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Updating Links & Resume PDF

- **Resume PDF:** Place `Mohammed_Imraan_resume_3.pdf` in `public/resume/` and update `resumePdfUrl` in `src/data/profile.ts` to `"/resume/Mohammed_Imraan_resume_3.pdf"`.
- **Social & Project URLs:** Update verified `url` / `githubUrl` / `liveDemoUrl` / `verificationUrl` fields in `src/data/profile.ts`, `src/data/projects.ts`, and `src/data/achievements.ts`. Unset (`null`) links remain hidden automatically.
