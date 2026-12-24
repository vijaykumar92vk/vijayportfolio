# Vijay Kumar G — Dual-World Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Site-CCFF00?style=for-the-badge)](https://vijayportfolio-orpin.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

A cinematic, interactive portfolio presenting two identities in one experience:

- **BUILD** — software development, AI/ML, projects, skills, and GitHub activity.
- **CREATE** — filmmaking, content strategy, motion design, thumbnails, and social media work.

Built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, and Three.js.

**Live site:** [vijayportfolio-orpin.vercel.app](https://vijayportfolio-orpin.vercel.app)

---

## Highlights

### Two-world experience

- Animated split-screen landing experience
- Dedicated developer and creator routes
- Shared content configuration and persistent world selection
- Responsive layouts, cinematic transitions, and reduced-motion support

### Developer world

- Engineering project bento grid with detail modals
- Interactive lab and experiment components
- Skills constellation and categorized skill inspection
- Live GitHub profile, repository, language, event, and contribution activity
- Reusable data-driven portfolio sections

### Creator world

- Showreel and video showcase
- Before-and-after thumbnail comparison
- Vertical reels carousel
- Social growth and audience metrics
- Creator moments, leadership, awards, and event experience

### Shared interactions

- Preloader and custom magnetic cursor
- Lenis smooth scrolling synchronized with GSAP ScrollTrigger
- Cinematic spotlight and film-grain overlays
- Command palette with `Ctrl/Cmd + K`
- Resume preview modal
- Konami Code easter egg
- Magnetic calls to action and multi-step contact section

---

## Tech Stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js 14, React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS, CSS variables |
| Animation | Framer Motion, GSAP, ScrollTrigger, Lenis |
| 3D / Visual | Three.js |
| Icons | Lucide React |
| Data | GitHub REST API with in-app fallback data |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm

### Installation

```bash
git clone https://github.com/vijaykumar92vk/vijayportfolio.git
cd vijayportfolio
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Clean `.next` and create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run Next.js ESLint checks |
| `npm run typecheck` | Run TypeScript without emitting files |

---

## Environment Variables

The portfolio runs without environment variables. GitHub activity is enhanced with an optional personal access token.

Create `.env.local` in the project root:

```env
GITHUB_TOKEN=github_pat_your_token
```

The API route uses `GITHUB_TOKEN` for authenticated GitHub requests. If the token is absent or GitHub is unavailable, the application displays deterministic fallback telemetry.

> Use a read-only token with minimum GitHub permissions and never commit `.env` or `.env.local`.

---

## Project Structure

```text
src/
├── app/
│   ├── api/github/route.ts       # Live GitHub telemetry API
│   ├── create/page.tsx           # Creator-world route
│   ├── dev/page.tsx              # Developer-world route
│   ├── layout.tsx                # Global providers and metadata
│   └── page.tsx                  # Main split-world experience
├── components/
│   ├── creator/                  # Creator portfolio sections
│   ├── dev/                      # Developer portfolio sections
│   ├── global/                   # Cursor, preloader, navbar, modals
│   ├── hero/                     # Landing and mosaic components
│   ├── providers/                # Smooth-scroll provider
│   ├── shared/                   # Timeline, contact, footer
│   └── ui/                       # Reusable interface primitives
├── context/WorldContext.tsx      # Global build/create state
├── data/portfolio.ts             # Personal and portfolio content
└── lib/                          # Utilities and visual helpers
public/
└── images/                       # Portraits, thumbnails, and creator moments
```

---

## Customize the Portfolio

Most personal content is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts).

Update this file to change:

- Name, role, education, location, and contact details
- Social and external profile links
- Developer projects and technical skills
- Creator projects, videos, reels, thumbnails, and achievements
- Timeline milestones and leadership experience
- Testimonials and resume information

Image assets can be replaced under [`public/images`](public/images).

---

## GitHub Activity

The `/api/github` route retrieves public profile data, repositories, recent push activity, language distribution, and repository statistics.

It returns an in-app fallback response when:

- `GITHUB_TOKEN` is not configured
- GitHub API requests fail
- The public GitHub API rate limit is exceeded
- Network requests time out

The fallback keeps the portfolio usable and visually complete even when live telemetry is unavailable.

---

## Deployment

The project is configured for deployment on Vercel.

1. Import the GitHub repository in Vercel.
2. Add `GITHUB_TOKEN` as an environment variable if desired.
3. Use the following settings:

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Build command | `npm run build` |
| Output directory | `.next` |
| Install command | `npm install` |

Any environment variable changes require a new deployment.

---

## Accessibility

- Semantic page structure and keyboard-friendly controls
- Custom interactions designed to complement, not replace, native navigation
- `prefers-reduced-motion` support for users who disable animation
- Responsive behavior across desktop and mobile layouts

---

## Contact

- **Email:** [viijaykumar92vk92@gmail.com](mailto:viijaykumar92vk92@gmail.com)
- **GitHub:** [@vijaykumar92vk](https://github.com/vijaykumar92vk)
- **YouTube:** [Vijay Kumar](https://www.youtube.com/@Vijaykumar92vk)
- **Instagram:** [@92vijaykumarvk](https://instagram.com/92vijaykumarvk)
- **LinkedIn:** [Vijay Kumar](https://linkedin.com)

---

## Usage

This repository is structured as Vijay Kumar G's personal portfolio. Review and replace any personal information, media, or third-party content before reusing the design for another individual or commercial project.
