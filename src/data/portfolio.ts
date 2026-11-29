export type WorldMode = "dev" | "creator";

export interface DevProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  year: string;
  size: "large" | "medium" | "compact";
  accent: "lime" | "cyan";
  metrics: { label: string; value: string }[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  architecture: string[];
  codeSnippet: string;
  previewStyle: "engine" | "realtime" | "ai" | "design" | "cli";
}

export interface SkillNode {
  id: string;
  name: string;
  category: "languages" | "frameworks" | "cloud" | "creative";
  level: number; // 1-100
  orbit: 1 | 2 | 3;
  angle: number; // degrees
  tagline: string;
  usedIn: string[];
}

export interface CreatorVideo {
  id: string;
  title: string;
  category: "Motion Design" | "Tech Breakdown" | "Cinematography" | "Client Edit";
  views: string;
  duration: string;
  retention: string;
  ctr: string;
  published: string;
  thumbnail: string;
  palette: [string, string];
  scenes: { time: string; label: string; hue: string; caption: string }[];
  tools: string[];
  summary: string;
}

export interface ThumbnailCase {
  id: string;
  title: string;
  client: string;
  ctrBefore: string;
  ctrAfter: string;
  lift: string;
  rawImage: string;
  finalImage: string;
  overlayHeadline: string;
  overlayBadge: string;
  notes: string[];
}

export interface VerticalReel {
  id: string;
  title: string;
  hook: string;
  platform: "Reels" | "Shorts" | "TikTok";
  views: string;
  likes: string;
  shares: string;
  duration: string;
  accent: string;
  secondary: string;
  thumbnail: string;
  beats: string[];
}

export interface TimelineMilestone {
  year: string;
  world: "dev" | "creator" | "hybrid";
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  world: "dev" | "creator";
}

export const SITE_CONFIG = {
  name: "Vijay Kumar",
  monogram: "VK",
  handle: "@vijaykumar92vk",
  githubUsername: "vijaykumar92vk",
  email: "vijaykumar92vk@gmail.com",
  location: "India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  availability: "Available for Q2/Q3 builds & visual partnerships",
  socials: {
    github: "https://github.com/vijaykumar92vk",
    youtube: "https://youtube.com",
    x: "https://x.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  resume: {
    title: "Full-Stack Engineer & Creative Motion Director",
    summary:
      "Multi-disciplinary builder bridging low-latency TypeScript web architecture with high-retention cinematography, motion design, and viral content systems.",
    experience: [
      {
        period: "2024 — Present",
        role: "Independent Full-Stack Engineer & Motion Creator",
        org: "Two Worlds Studio",
        bullets: [
          "Architected interactive Next.js, WebGL, and real-time collaborative web products for startups.",
          "Directed & edited 120+ long-form YouTube breakdowns, showreels, and high-CTR thumbnail systems totaling 4.8M+ views.",
        ],
      },
      {
        period: "2022 — 2024",
        role: "Frontend & Creative Systems Developer",
        org: "Digital Product Collectives",
        bullets: [
          "Shipped design systems, GSAP kinetic landing experiences, and edge-cached full-stack apps with sub-100ms TTFB.",
          "Automated video asset pipelines and brand motion toolkits using Node.js, FFmpeg, and After Effects scripting.",
        ],
      },
    ],
    coreStack: [
      "TypeScript",
      "Next.js App Router",
      "React 18",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP ScrollTrigger",
      "Node.js",
      "PostgreSQL",
      "Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Blender",
    ],
  },
};

export const DEV_PROJECTS: DevProject[] = [
  {
    id: "pulse-canvas",
    title: "PulseCanvas Studio",
    tagline: "Browser-native motion timeline & WebGL shader composer",
    description:
      "A 60fps collaborative motion-graphics playground built in Next.js & TypeScript with keyframe bezier curves, live GLSL post-processing, and instant MP4/WebM frame export.",
    category: "Creative Engineering",
    year: "2026",
    size: "large",
    accent: "lime",
    metrics: [
      { label: "Frame Budget", value: "16.6ms" },
      { label: "Lighthouse", value: "99/100" },
      { label: "Export Speed", value: "3.4x" },
    ],
    stack: ["Next.js 14", "TypeScript", "WebGL2", "WebCodecs", "Zustand", "Tailwind"],
    liveUrl: "https://github.com/vijaykumar92vk",
    repoUrl: "https://github.com/vijaykumar92vk",
    architecture: [
      "Lock-free ring buffer syncing timeline scrub state with offscreen canvas workers",
      "Custom cubic-bezier interpolation engine driving both CSS transforms and shader uniforms",
      "Edge-persisted project snapshots with deterministic undo/redo command stack",
    ],
    codeSnippet: `export function evaluateTrack(track: Keyframe[], t: number) {
  const seg = binarySearchSegment(track, t);
  const eased = cubicBezier(seg.ease)(normalize(t, seg.a, seg.b));
  return lerp(seg.from, seg.to, eased);
}`,
    previewStyle: "engine",
  },
  {
    id: "velox-realtime",
    title: "Velox Edge Telemetry",
    tagline: "Sub-50ms distributed event stream & observability HUD",
    description:
      "Real-time developer dashboard visualizing edge worker traces, WebSocket heartbeats, and cold-start flamegraphs with zero-re-render canvas charts.",
    category: "Distributed Systems",
    year: "2025",
    size: "medium",
    accent: "cyan",
    metrics: [
      { label: "P99 Latency", value: "38ms" },
      { label: "Events/sec", value: "24K+" },
    ],
    stack: ["React", "TypeScript", "WebSockets", "Redis Streams", "Canvas API"],
    liveUrl: "https://github.com/vijaykumar92vk",
    repoUrl: "https://github.com/vijaykumar92vk",
    architecture: [
      "Batched binary frame decoder streaming metrics into typed Float32Arrays",
      "Virtualised log inspector rendering 100k+ structured JSON events smoothly",
    ],
    codeSnippet: `const stream = createRingStream<MetricFrame>(4096);
socket.onmessage = (e) => stream.push(decodeFrame(e.data));`,
    previewStyle: "realtime",
  },
  {
    id: "frameforge-ai",
    title: "FrameForge Pipeline",
    tagline: "Automated creator media pipeline & smart rough-cut engine",
    description:
      "Full-stack creator utility that analyzes raw multi-cam recordings, removes silence via audio RMS gating, generates chapter markers, and exports Premiere XML timelines.",
    category: "Developer Tooling",
    year: "2025",
    size: "medium",
    accent: "lime",
    metrics: [
      { label: "Edit Time Saved", value: "68%" },
      { label: "XML Accuracy", value: "99.4%" },
    ],
    stack: ["Node.js", "FFmpeg", "TypeScript", "Next.js", "Prisma"],
    liveUrl: "https://github.com/vijaykumar92vk",
    repoUrl: "https://github.com/vijaykumar92vk",
    architecture: [
      "Streaming PCM amplitude detector classifying speech cadence and natural pauses",
      "Deterministic Premiere Pro & DaVinci Resolve FCPXML timeline generator",
    ],
    codeSnippet: `const cuts = detectSilenceRanges(pcmBuffer, {
  thresholdDb: -34,
  minSilenceMs: 420,
  padMs: 85,
});`,
    previewStyle: "ai",
  },
  {
    id: "kinetic-ui",
    title: "Kinetic UI Primitives",
    tagline: "Spring-physics component kit & micro-interaction tokens",
    description:
      "Accessible headless React primitives tuned with Framer Motion springs, magnetic hitboxes, and reduced-motion fallbacks for editorial web experiences.",
    category: "Design Systems",
    year: "2025",
    size: "compact",
    accent: "cyan",
    metrics: [
      { label: "Bundle Size", value: "6.2KB" },
      { label: "Components", value: "32+" },
    ],
    stack: ["React 18", "Framer Motion", "Radix UI", "Tailwind CSS"],
    liveUrl: "https://github.com/vijaykumar92vk",
    repoUrl: "https://github.com/vijaykumar92vk",
    architecture: [
      "Zero-runtime CSS token architecture paired with GPU-composited motion transforms",
      "Full WAI-ARIA keyboard navigation and prefers-reduced-motion compliance",
    ],
    codeSnippet: `<Magnetic strength={0.35} radius={96}>
  <KineticButton variant="cyber">Launch</KineticButton>
</Magnetic>`,
    previewStyle: "design",
  },
  {
    id: "gitpulse-cli",
    title: "DevPulse CLI & Overlay",
    tagline: "OBS-ready live coding HUD & GitHub commit visualizer",
    description:
      "Bridges coding and streaming: pipes live git diffs, active branch status, and Pomodoro build sprints directly into a sleek transparent browser source overlay.",
    category: "Open Source",
    year: "2024",
    size: "compact",
    accent: "lime",
    metrics: [
      { label: "Zero Config", value: "1 Cmd" },
      { label: "CPU Overhead", value: "<1%" },
    ],
    stack: ["TypeScript", "Node.js", "SSE", "Git Hooks"],
    liveUrl: "https://github.com/vijaykumar92vk",
    repoUrl: "https://github.com/vijaykumar92vk",
    architecture: [
      "Lightweight local SSE daemon watching .git/HEAD and staged diff statistics",
      "Customizable chroma-safe HUD themes matching dual-world brand palettes",
    ],
    codeSnippet: `npx devpulse --port 4310 --theme cyber-lime --obs-hud`,
    previewStyle: "cli",
  },
];

export const SKILL_NODES: SkillNode[] = [
  // Orbit 1 (Core Languages)
  {
    id: "typescript",
    name: "TypeScript",
    category: "languages",
    level: 96,
    orbit: 1,
    angle: 20,
    tagline: "Strict end-to-end type safety across web & tooling",
    usedIn: ["PulseCanvas Studio", "Velox Edge Telemetry", "FrameForge Pipeline"],
  },
  {
    id: "javascript",
    name: "ES2024 / JS",
    category: "languages",
    level: 95,
    orbit: 1,
    angle: 140,
    tagline: "Canvas engines, Web Audio, and high-FPS browser runtimes",
    usedIn: ["PulseCanvas Studio", "Kinetic UI Primitives"],
  },
  {
    id: "python",
    name: "Python",
    category: "languages",
    level: 84,
    orbit: 1,
    angle: 260,
    tagline: "Automation scripts, media tooling, and AI pipelines",
    usedIn: ["FrameForge Pipeline"],
  },
  // Orbit 2 (Frameworks & Motion)
  {
    id: "nextjs",
    name: "Next.js",
    category: "frameworks",
    level: 95,
    orbit: 2,
    angle: 55,
    tagline: "App Router, Server Actions, Edge APIs & ISR architectures",
    usedIn: ["PulseCanvas Studio", "Two Worlds Portfolio"],
  },
  {
    id: "react",
    name: "React 18",
    category: "frameworks",
    level: 96,
    orbit: 2,
    angle: 125,
    tagline: "Concurrent UI patterns, custom hooks & zero-jank rendering",
    usedIn: ["Velox Edge Telemetry", "Kinetic UI Primitives"],
  },
  {
    id: "framer",
    name: "Framer Motion",
    category: "creative",
    level: 94,
    orbit: 2,
    angle: 195,
    tagline: "Spring choreography, layoutId morphs & gesture physics",
    usedIn: ["Kinetic UI Primitives", "Two Worlds Portfolio"],
  },
  {
    id: "gsap",
    name: "GSAP + Lenis",
    category: "creative",
    level: 91,
    orbit: 2,
    angle: 275,
    tagline: "ScrollTrigger timelines, pinned narratives & inertia scroll",
    usedIn: ["Two Worlds Portfolio", "Brand Microsites"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frameworks",
    level: 97,
    orbit: 2,
    angle: 345,
    tagline: "Token-driven multi-theme design systems at warp speed",
    usedIn: ["All Web Projects"],
  },
  // Orbit 3 (Cloud, Systems & Creative Engines)
  {
    id: "nodejs",
    name: "Node.js",
    category: "cloud",
    level: 90,
    orbit: 3,
    angle: 10,
    tagline: "CLI tooling, WebSocket servers & streaming media workers",
    usedIn: ["FrameForge Pipeline", "DevPulse CLI"],
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    category: "cloud",
    level: 85,
    orbit: 3,
    angle: 78,
    tagline: "Relational modeling, Prisma schemas & query tuning",
    usedIn: ["FrameForge Pipeline"],
  },
  {
    id: "vercel-docker",
    name: "Cloud & Docker",
    category: "cloud",
    level: 86,
    orbit: 3,
    angle: 155,
    tagline: "Edge deployments, containerized workers & CI/CD pipelines",
    usedIn: ["Velox Edge Telemetry"],
  },
  {
    id: "webgl",
    name: "Canvas / Shaders",
    category: "creative",
    level: 88,
    orbit: 3,
    angle: 225,
    tagline: "Procedural flow fields, particle sims & visual effects",
    usedIn: ["PulseCanvas Studio", "Interactive Lab"],
  },
  {
    id: "premiere-ae",
    name: "Premiere / AE",
    category: "creative",
    level: 95,
    orbit: 3,
    angle: 300,
    tagline: "Kinetic typography, VFX compositing & expression scripting",
    usedIn: ["2026 Showreel", "YouTube Systems"],
  },
];

export const SHOWREEL_CHAPTERS = [
  { time: 0, label: "00:00  INTRO & BRAND PULSE", scene: "Kinetic identity cuts & bass-synced typography" },
  { time: 12, label: "00:12  MOTION GRAPHICS", scene: "3D UI breakdowns, glass shaders & HUD overlays" },
  { time: 24, label: "00:24  YOUTUBE STORYTELLING", scene: "High-retention pacing, J-cuts & sound design" },
  { time: 36, label: "00:36  BRAND & REELS", scene: "Vertical viral hooks & creator campaign sprints" },
];

export const CREATOR_VIDEOS: CreatorVideo[] = [
  {
    id: "vid-two-worlds",
    title: "How I Built a Dual-Identity Studio From a Single Desk",
    category: "Cinematography",
    views: "412K",
    duration: "14:28",
    retention: "71% AVD",
    ctr: "11.8% CTR",
    published: "2 weeks ago",
    thumbnail: "/images/thumb-setup-final.jpg",
    palette: ["#FF2E88", "#00E5FF"],
    scenes: [
      { time: "00:00", label: "Cold Open Hook", hue: "from-[#FF2E88]/70 to-[#0A0A0A]", caption: "Whip-pan transition from IDE code to 4K cinema timeline" },
      { time: "03:40", label: "Lighting Diagram", hue: "from-[#00E5FF]/60 to-[#140B14]", caption: "Animated 3D overhead key/rim lighting breakdown" },
      { time: "08:15", label: "Color Grade A/B", hue: "from-[#FF6B35]/70 to-[#0A0A0A]", caption: "S-Log3 to custom teal-magenta cinema LUT transform" },
      { time: "12:10", label: "Workflow Speedrun", hue: "from-[#CCFF00]/50 to-[#0A0A0A]", caption: "Automated Node.js ingest to Premiere Pro sequence" },
    ],
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    summary: "Mini-documentary combining custom animated lighting diagrams, rhythmic sound design, and an engineering deep dive into automated creator rigs.",
  },
  {
    id: "vid-night-code",
    title: "Inside 72 Hours Shipping an AI Motion Engine (Documentary)",
    category: "Tech Breakdown",
    views: "685K",
    duration: "19:42",
    retention: "68% AVD",
    ctr: "13.2% CTR",
    published: "1 month ago",
    thumbnail: "/images/thumb-doc-final.jpg",
    palette: ["#FF6B35", "#FF2E88"],
    scenes: [
      { time: "00:00", label: "The 72h Clock", hue: "from-[#FF6B35]/75 to-[#0A0A0A]", caption: "High-tension countdown title sequence with tactile SFX" },
      { time: "06:20", label: "Architecture Viz", hue: "from-[#FF2E88]/65 to-[#0A0A0A]", caption: "Custom After Effects isometric pipeline visualizer" },
      { time: "13:05", label: "3AM Bug Crisis", hue: "from-[#FF2E88]/55 to-[#1A0D0A]", caption: "Handheld moody B-roll paired with synth bass tension" },
      { time: "17:50", label: "Launch Reveal", hue: "from-[#00E5FF]/60 to-[#0A0A0A]", caption: "Live demo crescendo with kinetic metrics overlay" },
    ],
    tools: ["After Effects", "Premiere Pro", "Soundly"],
    summary: "Story-first developer documentary crafted like a streaming mini-doc — blending moody cinematography with crisp animated technical diagrams.",
  },
  {
    id: "vid-3d-motion",
    title: "Procedural Glass & Chrome Motion Design Breakdown",
    category: "Motion Design",
    views: "294K",
    duration: "11:05",
    retention: "74% AVD",
    ctr: "10.6% CTR",
    published: "6 weeks ago",
    thumbnail: "/images/thumb-motion-final.jpg",
    palette: ["#FF2E88", "#FF6B35"],
    scenes: [
      { time: "00:00", label: "Hero Render Reveal", hue: "from-[#FF2E88]/70 to-[#0A0A0A]", caption: "Iridescent caustics reveal synced to percussive hits" },
      { time: "02:55", label: "Clay Wireframe Pass", hue: "from-zinc-500/60 to-[#0A0A0A]", caption: "Split-screen clay geometry vs final Octane refraction" },
      { time: "06:30", label: "Dispersion Nodes", hue: "from-[#00E5FF]/65 to-[#0A0A0A]", caption: "Clean zoom-in walkthrough of shader dispersion curves" },
      { time: "09:40", label: "Compositing Polish", hue: "from-[#FF6B35]/70 to-[#0A0A0A]", caption: "Halation, chromatic aberration, and 35mm grain finish" },
    ],
    tools: ["Blender", "After Effects", "DaVinci Resolve"],
    summary: "Deep visual craft breakdown turning raw grey viewport geometry into luminous broadcast-grade motion assets.",
  },
  {
    id: "vid-retention-edit",
    title: "The Science of 70%+ Retention Editing in Modern Tech Media",
    category: "Client Edit",
    views: "528K",
    duration: "16:14",
    retention: "73% AVD",
    ctr: "12.4% CTR",
    published: "2 months ago",
    thumbnail: "/images/thumb-setup-final.jpg",
    palette: ["#FF6B35", "#00E5FF"],
    scenes: [
      { time: "00:00", label: "3-Second Pattern Interrupt", hue: "from-[#FF2E88]/70 to-[#0A0A0A]", caption: "Visual proof in the first 45 frames before the title drops" },
      { time: "04:50", label: "Pacing Heatmap", hue: "from-[#FF6B35]/65 to-[#0A0A0A]", caption: "Overlaying real YouTube retention graphs onto timeline cuts" },
      { time: "10:20", label: "Micro Sound Design", hue: "from-[#00E5FF]/60 to-[#0A0A0A]", caption: "Layering risers, room tone, and subtle UI foley" },
      { time: "14:40", label: "Payoff Loop", hue: "from-[#FF2E88]/65 to-[#0A0A0A]", caption: "Closing open narrative loops without outro drop-off" },
    ],
    tools: ["Premiere Pro", "After Effects", "Audition"],
    summary: "Deconstructing frame-by-frame pacing, visual resets, and audio layering used across top tech creator channels.",
  },
];

export const THUMBNAIL_CASES: ThumbnailCase[] = [
  {
    id: "case-setup",
    title: "Dual-World Studio Overhaul",
    client: "Tech & Creator Channel",
    ctrBefore: "4.6%",
    ctrAfter: "11.8%",
    lift: "+156% CTR",
    rawImage: "/images/thumb-setup-raw.jpg",
    finalImage: "/images/thumb-setup-final.jpg",
    overlayHeadline: "ONE DESK. TWO WORLDS.",
    overlayBadge: "4K STUDIO BUILD",
    notes: [
      "Split complementary Magenta/Cyan rim lighting isolates hero gear from shadow",
      "Removed desk clutter and rebuilt monitor glow for instant mobile readability",
      "Curved contrast S-curve + selective subject sharpening boosted scroll-stop rate",
    ],
  },
  {
    id: "case-doc",
    title: "72-Hour Build Documentary",
    client: "Founder Documentary",
    ctrBefore: "5.1%",
    ctrAfter: "13.2%",
    lift: "+158% CTR",
    rawImage: "/images/thumb-doc-raw.jpg",
    finalImage: "/images/thumb-doc-final.jpg",
    overlayHeadline: "72 HOURS. ZERO SLEEP.",
    overlayBadge: "MINI-DOC",
    notes: [
      "Converted flat S-Log3 silhouette into dramatic warm sunset key + magenta edge separation",
      "Added volumetric haze and subtle anamorphic flare to create cinematic intrigue",
      "Designed 3-word focal hook readable even at 168px mobile feed width",
    ],
  },
  {
    id: "case-motion",
    title: "Procedural 3D Glass Breakdown",
    client: "Motion Design Showcase",
    ctrBefore: "3.9%",
    ctrAfter: "10.6%",
    lift: "+171% CTR",
    rawImage: "/images/thumb-motion-raw.jpg",
    finalImage: "/images/thumb-motion-final.jpg",
    overlayHeadline: "CLAY TO CINEMA",
    overlayBadge: "3D BREAKDOWN",
    notes: [
      "Replaced flat clay wireframe with high-energy spectral refraction & obsidian void",
      "Engineered bright focal caustics along rule-of-thirds intersections",
      "Tested 3 micro-variants via YouTube Test & Compare before locking winner",
    ],
  },
];

export const VERTICAL_REELS: VerticalReel[] = [
  {
    id: "reel-1",
    title: "1-Second Code-to-Cinema Whip Transition",
    hook: "Stop cutting on black frames — try this motion-blur match cut.",
    platform: "Reels",
    views: "1.2M",
    likes: "148K",
    shares: "32K",
    duration: "0:34",
    accent: "#FF2E88",
    secondary: "#FF6B35",
    thumbnail: "/images/thumb-setup-final.jpg",
    beats: ["Hook 0:00", "Speed Ramp 0:09", "SFX Layer 0:18", "Final Result 0:27"],
  },
  {
    id: "reel-2",
    title: "Fixing Flat S-Log3 Footage in 20 Seconds",
    hook: "3 color nodes that instantly turn bedroom footage into Netflix vibes.",
    platform: "Shorts",
    views: "890K",
    likes: "94K",
    shares: "21K",
    duration: "0:41",
    accent: "#FF6B35",
    secondary: "#00E5FF",
    thumbnail: "/images/thumb-doc-final.jpg",
    beats: ["Raw Footage", "Contrast Pivot", "Split Tone", "Halation Glow"],
  },
  {
    id: "reel-3",
    title: "Kinetic Typography Expressions Cheat Sheet",
    hook: "One overshoot expression that makes every title feel handcrafted.",
    platform: "Reels",
    views: "740K",
    likes: "88K",
    shares: "29K",
    duration: "0:29",
    accent: "#FF2E88",
    secondary: "#CCFF00",
    thumbnail: "/images/thumb-motion-final.jpg",
    beats: ["Keyframes", "Graph Editor", "Spring Decay", "Render Output"],
  },
  {
    id: "reel-4",
    title: "Automating Rough Cuts with Node.js + FFmpeg",
    hook: "I wrote 80 lines of TypeScript so I never trim silence manually again.",
    platform: "Shorts",
    views: "1.05M",
    likes: "132K",
    shares: "44K",
    duration: "0:48",
    accent: "#00E5FF",
    secondary: "#FF2E88",
    thumbnail: "/images/thumb-setup-final.jpg",
    beats: ["The Bottleneck", "RMS Script", "XML Export", "Premiere Import"],
  },
  {
    id: "reel-5",
    title: "Why 90% of Thumbnails Fail on Mobile",
    hook: "Zoom out to 10% before exporting — if you can't read the silhouette, redo it.",
    platform: "Reels",
    views: "615K",
    likes: "71K",
    shares: "19K",
    duration: "0:36",
    accent: "#FF6B35",
    secondary: "#FF2E88",
    thumbnail: "/images/thumb-doc-final.jpg",
    beats: ["Squint Test", "Rim Separation", "3-Word Rule", "CTR Jump"],
  },
];

export const CREATOR_METRICS = [
  { label: "Total Organic Views", value: 4.8, suffix: "M+", detail: "Across YouTube, Reels & Shorts", spark: [14, 22, 28, 39, 52, 68, 86, 100] },
  { label: "Avg. Video Retention", value: 71, suffix: "%", detail: "Long-form storytelling average", spark: [48, 52, 55, 61, 64, 67, 70, 71] },
  { label: "Peak Thumbnail CTR", value: 13.2, suffix: "%", detail: "Validated via A/B packaging", spark: [4.6, 6.2, 7.8, 9.1, 10.4, 11.8, 12.6, 13.2] },
  { label: "Creator & Brand Shipments", value: 140, suffix: "+", detail: "Edits, reels, motion packs & launches", spark: [12, 24, 38, 55, 76, 98, 120, 140] },
];

export const CLIENT_BRANDS = [
  "KINETIC LABS",
  "NEON FRAME STUDIO",
  "HYPERBUILD",
  "CREATOR OS",
  "SYNTHWAVE MEDIA",
  "PULSE DEV",
  "ORBITAL VFX",
  "APEX CREATORS",
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "2021",
    world: "dev",
    title: "First Lines of Code",
    subtitle: "HTML, JavaScript & Obsession with Interactivity",
    description:
      "Started breaking apart websites in DevTools to understand how pixels moved at 60fps. Built first interactive apps, CLI scripts, and custom CSS animation engines.",
    highlights: ["Vanilla JS & DOM engines", "First open-source repos", "Algorithmic foundations"],
  },
  {
    year: "2022",
    world: "dev",
    title: "Full-Stack Architecture",
    subtitle: "TypeScript, React, Next.js & Production Systems",
    description:
      "Leveled up into end-to-end product engineering — designing type-safe APIs, scalable React interfaces, and ultra-fast web apps obsessively tuned for Core Web Vitals.",
    highlights: ["Next.js & TypeScript", "Real-time APIs & databases", "Component design systems"],
  },
  {
    year: "2023",
    world: "creator",
    title: "Entering the Motion World",
    subtitle: "Premiere Pro, After Effects & Visual Storytelling",
    description:
      "Fell in love with cinema pacing, kinetic typography, color grading, and viral thumbnail psychology — applying the same engineering rigor to every cut and keyframe.",
    highlights: ["High-retention YouTube editing", "Before/after thumbnail design", "Sound design & pacing"],
  },
  {
    year: "2024",
    world: "creator",
    title: "Scaling Creator Systems",
    subtitle: "Millions of Views & Brand Motion Direction",
    description:
      "Partnered with tech creators and digital brands to build repeatable visual identities, short-form reel pipelines, and automated rough-cut workflows.",
    highlights: ["4.8M+ organic views", "140+ edits & motion packs", "A/B tested packaging"],
  },
  {
    year: "2025—26",
    world: "hybrid",
    title: "Two Worlds, One Craft",
    subtitle: "Creative Technologist, Engineer & Motion Director",
    description:
      "Merging engineering precision with cinema-grade aesthetics — building unforgettable interactive web products, developer tools, and visual narratives under one roof.",
    highlights: ["GSAP + Framer + WebGL", "Interactive brand experiences", "End-to-end Build × Create"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote: "Vijay ships production Next.js features with the polish of a motion studio — our launch page hit 99 Lighthouse and tripled signups.",
    author: "Aarav Mehta",
    role: "Founder",
    company: "HyperBuild",
    world: "dev",
  },
  {
    id: "t2",
    quote: "Our channel's CTR jumped from 4.8% to 12.1% after Vijay rebuilt our thumbnail system and tightened the first-30-second pacing.",
    author: "Rohan Verma",
    role: "Tech YouTuber (320K+)",
    company: "CodeCraft Media",
    world: "creator",
  },
  {
    id: "t3",
    quote: "Rare to find someone who can debug a WebSocket pipeline in the morning and deliver a jaw-dropping 60fps product launch reel by evening.",
    author: "Elena Rostova",
    role: "Head of Product",
    company: "Kinetic Labs",
    world: "dev",
  },
  {
    id: "t4",
    quote: "Every single frame feels intentional. His motion graphics breakdowns turned our technical product demo into our highest-converting reel.",
    author: "Marcus Chen",
    role: "Creative Director",
    company: "Neon Frame Studio",
    world: "creator",
  },
  {
    id: "t5",
    quote: "Clean TypeScript, zero fluff, obsessive micro-interactions. Working with Vijay elevated our entire frontend architecture.",
    author: "Priya Nair",
    role: "Engineering Lead",
    company: "Pulse Dev",
    world: "dev",
  },
  {
    id: "t6",
    quote: "From raw flat S-Log footage to cinematic documentary feel — Vijay's color grade and sound design gave our series a signature look.",
    author: "Kabir Sharma",
    role: "Executive Producer",
    company: "Creator OS",
    world: "creator",
  },
];
