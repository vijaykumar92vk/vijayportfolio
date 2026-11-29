# 🚀 Animated Multi-Disciplinary Portfolio — Implementation Plan

**Repository:** `https://github.com/vijaykumar92vk/vijayportfolio`  
**Concept:** "Two Worlds, One Site" — Dual Identity (Dev / Code vs Content Creation / Motion)  
**Stack:** Next.js (App Router), TypeScript, Framer Motion, GSAP + ScrollTrigger, Lenis, Tailwind CSS

---

## 📐 Architecture & Core Concept

### "Two Worlds, One Site" Switcher
The defining feature of the portfolio is a split-screen entry screen that lets visitors choose or toggle between two distinct site themes and content modes:
1. **BUILD (Developer World)**
   - *Theme:* Dark `#050505` base, Electric Lime (`#CCFF00`) / Cyber Cyan (`#00E5FF`) accents, JetBrains Mono font details, code block aesthetics, terminal micro-interactions.
   - *Focus:* Code projects, full-stack tech stack, interactive lab experiments, GitHub live stats, engineering case studies.
2. **CREATE (Content Creator / Motion World)**
   - *Theme:* Deep Charcoal `#0A0A0A` base, Neon Magenta (`#FF2E88`) / Warm Sunset (`#FF6B35`) accents, Bebas Neue / Anton bold typography, film grain texture, smooth video previews.
   - *Focus:* Showreels, YouTube video showcase, thumbnail portfolio (before/after sliders), vertical shorts/reels, social media management metrics.

---

## 📑 Feature & Section Breakdown

### 1. Global Interactive Layer
- **Preloader:** SVG signature stroke animation + 0–100% counter reveal with `AnimatePresence`.
- **Custom Magnetic Cursor:** Multi-state cursor (Default dot + ring, Link magnetic pull, Video/Play icon state, View Project expansion state).
- **Lenis Smooth Scroll:** Silky smooth inertia scrolling synchronized with GSAP ScrollTrigger.
- **Cinematic Noise & Spotlight Overlay:** CSS radial gradient follow-mouse light spot + full-screen film grain canvas texture.
- **Command Palette (`Ctrl+K` / `⌘K`):** Quick jump modal to switch worlds, search projects, jump to sections, or download resume.
- **Sound Engine (Optional Audio Toggle):** Subtle UI hover clicks, state switch sound effects using Web Audio API / lightweight audio clips.

### 2. Hero & World Switcher (`/`)
- **Interactive Split Hero:** Half BUILD / Half CREATE visual split. Cursor hover expands the targeted side. Clicking locks the active world mode site-wide.
- **Kinetic Typography:** Staggered character reveal on page enter using `split-type` / Framer Motion.
- **Ambient Canvas:** Floating interactive mesh/particles reacting to mouse position.

### 3. Developer World Components (`/dev` or Mode: Dev)
- **Bento Grid Projects:** High-impact cards with 3D tilt effect on hover (`framer-motion`), live preview links, tech tag badges, and detail modal/page.
- **Interactive Lab / Playground:** Live minified web animations, custom shader canvas toys, button micro-interaction showcase.
- **Skills Orbit / Constellation:** Animated skill nodes grouped by languages, frameworks, cloud, and tools.
- **Live GitHub Activity:** Dynamic API fetch displaying contribution graph, top repos, stars, and real-time status pulse.

### 4. Creator World Components (`/create` or Mode: Creator)
- **Showreel Hero Section:** Embedded high-resolution showreel video with custom styled video controls and fullscreen modal preview.
- **YouTube & Content Grid:** Video cards with instant hover video scrubbing / preview GIF, view counts, and direct modal playback.
- **Thumbnail Showcase (Before/After Slider):** Interactive split slider comparing raw edit vs final thumbnail result.
- **Vertical Reels Carousel:** Swipeable / draggable vertical video player optimized for mobile and desktop preview.
- **Social Growth Metrics & Analytics:** Animated counter stats showcasing impressions, view counts, audience growth metrics, and client branding logos.

### 5. Shared Sections
- **Interactive Scroll Timeline (About Me):** Pinned GSAP timeline detailing journey from coding to content creation.
- **Testimonials & Collaborations Marquee:** Dual-row infinite scrolling ticker of feedback and client icons.
- **Contact & Call-To-Action:** Magnetic CTA button, interactive multi-step contact form, quick email copy button, and active timezone live clock.
- **Easter Eggs:** Konami Code keyboard sequence (`↑ ↑ ↓ ↓ ← → ← → B A`) triggering a retro glitch/confetti mode.

---

## 🛠️ Tech Stack & Dependencies

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.0.0",
    "gsap": "^3.12.5",
    "@studio-freight/lenis": "^1.0.42",
    "lucide-react": "^0.378.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.3.0",
    "canvas-confetti": "^1.9.3"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/node": "^20.0.0",
    "@types/react": "^18.3.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

---

## 🗺️ Step-by-Step Implementation Roadmap

### Phase 1: Repository Setup & Git Initialization
1. Initialize local Next.js project with TypeScript, Tailwind CSS, and App Router.
2. Initialize Git repository and link to `https://github.com/vijaykumar92vk/vijayportfolio`.
3. Push initial commit to `main` branch.

### Phase 2: Design System & Core Providers
1. Configure Tailwind themes, CSS custom properties for dual-world palettes, custom fonts (Bebas Neue / Space Grotesk / JetBrains Mono via `next/font`).
2. Build `WorldProvider` (React Context) managing `mode` state (`dev` | `creator`).
3. Build `LenisScrollProvider` for global smooth scrolling.
4. Build `CustomCursor` component with magnetic hitboxes.

### Phase 3: Hero & Preloader
1. Build `Preloader` component with animated SVG logo stroke and number counter.
2. Build split-screen `HeroSplit` component with hover expansion and dynamic background ambient canvas.
3. Wire mode state transitions (`AnimatePresence` page background shifts).

### Phase 4: Developer World Sections
1. Build `BentoProjects` grid with 3D hover physics.
2. Build `LabSection` featuring mini interactive code widgets.
3. Build `SkillsOrbit` and integrate GitHub stats API endpoint.

### Phase 5: Creator World Sections
1. Build `ShowreelPlayer` with custom kinetic video overlay.
2. Build `ThumbnailSlider` (Before/After image wipe effect).
3. Build `ReelsCarousel` and social analytics counter blocks.

### Phase 6: Shared Components, Command Palette & Polish
1. Build `ScrollTimeline` (About section with GSAP ScrollTrigger).
2. Build `CommandPalette` (`⌘K` modal triggerable anywhere).
3. Build `ContactSection` with animated form inputs and magnetic copy button.
4. Integrate Konami code easter egg.
5. Optimizations for mobile responsiveness and `prefers-reduced-motion`.

---

## 📦 How to Link and Push to GitHub

Execute the following commands in your terminal inside your project directory:

```bash
# 1. Initialize git (if not already initialized)
git init

# 2. Add all project files
git add .

# 3. Create initial commit
git commit -m "feat: initial portfolio architecture setup"

# 4. Set default branch to main
git branch -M main

# 5. Connect to your GitHub repository
git remote add origin https://github.com/vijaykumar92vk/vijayportfolio.git

# 6. Push code to GitHub
git push -u origin main
```

> **Note if repo already has files (e.g., README from GitHub creation):**
> If `git push -u origin main` fails with a rejection, run:
> `git pull origin main --rebase` then `git push -u origin main`.
