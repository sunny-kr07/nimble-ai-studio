# Nimble AI Studio

Website for **Nimble AI Studio** — an AI-native technology studio operating across two complementary engines: bespoke **AI Solutions** for businesses and owned multi-tenant **SaaS Products** (**EduPilot**, **Creator OS**, and **AI Career Copilot**).

## Features

- **Editorial Brand Experience**: Crafted in Nimble AI Studio's palette (`#F5F5F2` Flash White, `#080808` Obsidian Black, `#244B59` Dark Slate, `#F16A24` Electric Orange) with `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` typography.
- **Adaptive Floating Navigation**: Fixed pill navigation bar (`Navbar`) that senses underlying light/dark sections, adapts contrast and logo variants automatically, and provides a smooth tap-pill guide.
- **Interactive Scroll & Visual Choreography**:
  - **Hero Section**: Studio-blended 3D ring motion backdrop (`newvis.mp4`) with pointer parallax and grounded depth shadow.
  - **Solutions Stack**: Sticky left storytelling column paired with stacked capability glass cards linking to dedicated specification routes (`/solutions/:slug`).
  - **Products Accordion**: Fixed-column curtain-reveal card row highlighting product UI previews linking to interactive product blueprints (`/products/:slug`).
  - **Sticky Approach Timeline**: Desktop-pinned 4-stage progression (`Discover → Strategize → Build → Evolve`) driven by scroll progress with manual stage selection and automatic scroll resume.
  - **Why Nimble & Insights**: Blended loop sculpture (`minivis.mp4`), editorial insights showcase (`/insights/:slug`), dedicated **Careers** (`/careers`), **FAQs** (`/faqs`), and **404** (`*`) pages.
- **Validated Discovery Contact Intake**: Inquiry area selector, live blur/submit validation for required email and 10-digit phone numbers, optional scope notes, clipboard email copy, and pre-populated `mailto:` brief handoff.
- **Performance & Accessibility**: Lazy-loaded secondary routes, viewport/tab-aware WebGL pause (`IntersectionObserver` + `visibilitychange` in `ThreeOrbitalBackdrop`), and full `prefers-reduced-motion` support via Framer Motion `MotionConfig`.

## Tech Stack

- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 7](https://vite.dev/)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Routing**: [React Router DOM 6](https://reactrouter.com/)
- **Motion**: [Framer Motion 11](https://www.framer.com/motion/)
- **3D Ambient Graphics**: [Three.js](https://threejs.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Project Structure

```text
.
├── index.html                   # HTML shell, Google Fonts, SEO & OpenGraph metadata
├── public/
│   └── assets/                  # Static logos, favicon mark, and hero/section MP4 visuals
├── src/
│   ├── components/              # Reusable UI sections & interactive building blocks
│   │   ├── AboutSection.tsx
│   │   ├── ActionButton.tsx
│   │   ├── ApproachSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── InsightsSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── NimbleContinuumVideo.tsx
│   │   ├── ProductsSection.tsx
│   │   ├── SolutionGlassCard.tsx
│   │   ├── SolutionsSection.tsx
│   │   ├── TextReveal.tsx
│   │   ├── ThreeOrbitalBackdrop.tsx
│   │   └── WhyNimbleSection.tsx
│   ├── data/                    # Typed content schemas (ready to swap with a CMS/API)
│   │   ├── approach.ts
│   │   ├── faqs.ts
│   │   ├── insights.ts
│   │   ├── products.ts
│   │   └── solutions.ts
│   ├── pages/                   # Route-level views (secondary routes code-split via React.lazy)
│   │   ├── AboutPage.tsx
│   │   ├── ApproachPage.tsx
│   │   ├── CareersPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── FaqsPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── InsightDetailPage.tsx
│   │   ├── InsightsPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── ProductsPage.tsx
│   │   ├── ServiceDetailPage.tsx
│   │   └── SolutionsPage.tsx
│   ├── utils/
│   │   └── scroll.ts            # Snap-safe section scrolling & active section detection
│   ├── App.tsx                  # Router configuration & persistent chrome
│   ├── index.css                # Tailwind layers, smooth scroll, and custom theme variables
│   └── main.tsx                 # Application mount point
├── .env.example                 # Optional environment variable template (none required)
├── .gitignore
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts               # Rollup manual chunks (react, motion, three)
```

## Getting Started

### Prerequisites

- **Node.js** `18+` (recommended `20+`)
- **npm** `9+`

### Installation

```bash
npm install
```

### Development

Start the local Vite dev server with hot module replacement:

```bash
npm run dev
```

### Type Checking & Production Build

Run TypeScript validation and build the production bundle into `dist/`:

```bash
npm run typecheck
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Environment Variables

No environment variables or API keys are required to run or build this site. All content is typed locally in `src/data/` and contact submissions prepare a `mailto:` brief client-side.

If you extend the app with analytics or a backend contact endpoint, copy `.env.example` to `.env` and expose client values only with the `VITE_` prefix:

```bash
cp .env.example .env
```

Never commit `.env` or secret keys—`.env` and `.env.*` (except `.env.example`) are ignored by Git.

## Deployment

This project builds to a static Single-Page Application in `dist/` via `npm run build` and deploys cleanly to Vercel, Netlify, or Cloudflare Pages.

Because routing uses HTML5 History (`BrowserRouter`)—including custom **404** handling (`*`)—configure SPA fallback rewrites on your hosting provider so direct hits to any route resolve to `/index.html`:

- **Vercel**: Auto-detected (`vite`), or add a rewrite rule from `/(.*)` to `/index.html` in `vercel.json`.
- **Netlify**: Set publish directory to `dist` and build command to `npm run build`, and add `/* /index.html 200` in `public/_redirects`.
- **Cloudflare Pages**: Build command `npm run build`, output directory `dist` (Cloudflare handles SPA fallback automatically when no `404.html` overrides it).
