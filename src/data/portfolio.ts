export type WorldMode = "dev" | "creator";

export type SkillLevel =
  | "Proficient"
  | "Working Knowledge"
  | "Learning"
  | "Exploring";

export type ProjectStatus = "Completed" | "Ongoing" | "Experimental";

export interface DevProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  year: string;
  status: ProjectStatus;
  size: "large" | "medium" | "compact";
  accent: "lime" | "cyan";
  highlights: { label: string; value: string }[];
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
  category: "languages" | "frontend" | "backend" | "cs_ai" | "tools";
  proficiency: SkillLevel;
  orbit: 1 | 2 | 3;
  angle: number; // degrees
  tagline: string;
  subSkills: string[];
}

export interface CreatorProject {
  id: string;
  title: string;
  category: "Travel Film" | "Content Series" | "Event Media" | "Motion & Design";
  status: ProjectStatus;
  format: string;
  year: string;
  highlightTag: string;
  thumbnail: string;
  palette: [string, string];
  scenes: { time: string; label: string; hue: string; caption: string }[];
  tools: string[];
  skillsDemonstrated: string[];
  summary: string;
}

export interface ThumbnailCase {
  id: string;
  title: string;
  context: string;
  focusLabel: string;
  status: ProjectStatus;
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
  platform: "Reels" | "Shorts";
  categoryTag: string;
  status: ProjectStatus;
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

export interface LeadershipRole {
  id: string;
  organization: string;
  role: string;
  year: string;
  highlight?: string;
  responsibilities: string[];
}

export interface MajorEvent {
  id: string;
  name: string;
  date?: string;
  venue?: string;
  budget?: string;
  summary: string;
  activities: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  year?: string;
  detail: string;
  world: "dev" | "creator" | "hybrid";
}

export const SITE_CONFIG = {
  name: "Vijay Kumar G",
  shortName: "Vijay Kumar",
  monogram: "VK",
  handle: "@92vijaykumarvk",
  githubUsername: "vijaykumar92vk",
  youtubeChannel: "Vijay Kumar",
  instagramHandle: "@92vijaykumarvk",
  email: "vijaykumar92vk@gmail.com",
  location: "Mangalore, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  education: {
    degree: "B.Tech Computer Science Engineering (AI & ML)",
    year: "2nd Year",
    institution:
      "NxtWave Innovation of Advanced Technologies (NIAT), in collaboration with Yenepoya",
    shortInstitution: "NIAT × Yenepoya, Mangalore",
  },
  identities: [
    "Aspiring Software Developer",
    "CSE (AI & ML) Student",
    "Creative Technologist",
    "Content Creator",
    "Video Editor",
    "Visual Storyteller",
  ],
  positioningStatement:
    "I'm a Computer Science Engineering student, developer and creative technologist exploring the intersection of software engineering, artificial intelligence and creative media. I enjoy building digital experiences, experimenting with emerging technologies and telling stories through content creation.",
  introduction:
    "I'm a second-year Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, passionate about software development, emerging technologies and creative problem-solving. Alongside engineering, I'm a content creator and visual storyteller interested in video production, cinematography, motion graphics and digital media.",
  availability:
    "Open to SWE / AI-ML internships, web builds & creative collaborations",
  socials: {
    github: "https://github.com/vijaykumar92vk",
    youtube: "https://youtube.com",
    instagram: "https://instagram.com/92vijaykumarvk",
    linkedin: "https://linkedin.com",
  },
  resume: {
    title:
      "B.Tech CSE (AI & ML) Student · Aspiring Software Developer & Creative Technologist",
    summary:
      "Second-year Computer Science Engineering (AI & ML) student at NIAT × Yenepoya combining full-stack web development, DSA, and AI/creative automation exploration with visual storytelling, video production, and student media leadership.",
    education: [
      {
        period: "2025 — Present (2nd Year)",
        degree: "B.Tech Computer Science Engineering (AI & ML)",
        institution:
          "NxtWave Innovation of Advanced Technologies (NIAT), in collaboration with Yenepoya",
        highlights: [
          "Year 1: Python, C++, HTML5, CSS3, JavaScript, CS fundamentals & problem-solving",
          "Year 2: DSA, DBMS & SQL, React.js, Node.js, Express.js, SQLite, MERN exploration & AI/ML foundations",
        ],
      },
    ],
    experience: [
      {
        period: "2026 — Present",
        role: "Vice President & Social Media Lead",
        org: "NIAT Mangalore Media Club",
        bullets: [
          "Co-led club planning and execution, conducting 2–3 creative photography, videography & filmmaking activities per month.",
          "Organized flagship campus events including Frame Fest and The Creator Experience (Aug 27, 2026 at YSET Auditorium).",
          "Managed event promotions, workshop coverage & reels—achieving ~1.5 lakh social media reach in seven days.",
        ],
      },
      {
        period: "Ongoing",
        role: "Independent Content Creator & Visual Storyteller",
        org: "YouTube (Vijay Kumar) & Instagram (@92vijaykumarvk)",
        bullets: [
          "Produced travel films (First Solo Ride at 18, South Goa Cinematic Vlog) and the Engineering Life college series.",
          "Awarded GRIT Award 2026 (Content Creation) and selected for the 3-day NIAT Creator Fest workshop in Hyderabad.",
        ],
      },
    ],
    technicalStack: [
      { name: "HTML5 & CSS3", level: "Proficient" as SkillLevel },
      { name: "JavaScript", level: "Working Knowledge" as SkillLevel },
      { name: "React.js", level: "Working Knowledge" as SkillLevel },
      { name: "Python", level: "Working Knowledge" as SkillLevel },
      { name: "C++ & DSA", level: "Learning" as SkillLevel },
      { name: "Node.js & Express.js", level: "Learning" as SkillLevel },
      { name: "SQLite & DBMS", level: "Working Knowledge" as SkillLevel },
      { name: "Git, GitHub & VS Code", level: "Working Knowledge" as SkillLevel },
      { name: "Remotion & AI Automation", level: "Exploring" as SkillLevel },
    ],
    creativeStack: [
      { name: "Premiere Pro & CapCut", level: "Proficient" as SkillLevel },
      { name: "DaVinci Resolve & After Effects", level: "Working Knowledge" as SkillLevel },
      { name: "Photoshop & Canva", level: "Proficient" as SkillLevel },
      { name: "Travel Cinematography & Storytelling", level: "Working Knowledge" as SkillLevel },
    ],
  },
};

export const DEV_PROJECTS: DevProject[] = [
  {
    id: "fullstack-ccbp-practice",
    title: "Full-Stack Web Development Practice",
    tagline:
      "Practical frontend, backend & database engineering through the CCBP journey",
    description:
      "Hands-on web development projects and structured engineering exercises built through the CCBP learning curriculum—connecting responsive React user interfaces with Node.js/Express APIs and SQLite relational storage.",
    category: "Web Development",
    year: "2025—26",
    status: "Ongoing",
    size: "large",
    accent: "lime",
    highlights: [
      { label: "Status", value: "Ongoing" },
      { label: "Layers", value: "UI · API · DB" },
      { label: "Track", value: "CCBP / MERN" },
    ],
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "SQLite",
    ],
    liveUrl: "https://github.com/vijaykumar92vk",
    repoUrl: "https://github.com/vijaykumar92vk",
    architecture: [
      "Component-based React.js interfaces with clean props, state, and event handling",
      "Express.js REST routing, request/response lifecycle, and modular Node.js server setup",
      "SQLite relational tables, SQL queries, and full-stack CRUD integration practice",
    ],
    codeSnippet: `app.get("/api/projects", async (_req, res) => {
  const rows = await db.all(
    "SELECT id, title, category, status FROM projects ORDER BY id DESC"
  );
  res.json({ count: rows.length, projects: rows });
});`,
    previewStyle: "realtime",
  },
  {
    id: "remotion-programmatic-video",
    title: "Remotion & Programmatic Video Creation",
    tagline: "Generating animated motion graphics & scenes directly with React code",
    description:
      "Creative coding experiments using Remotion, React.js, and Google Antigravity to compose animated typography, scene-based transitions, motion timing, and visual effects purely through code.",
    category: "Creative Development / Video Tech",
    year: "2026",
    status: "Experimental",
    size: "medium",
    accent: "cyan",
    highlights: [
      { label: "Status", value: "Experimental" },
      { label: "Engine", value: "Remotion" },
      { label: "Workflow", value: "Code → MP4" },
    ],
    stack: [
      "Remotion",
      "React.js",
      "JavaScript",
      "Google Antigravity",
      "npm",
      "PowerShell",
    ],
    liveUrl: "https://github.com/vijaykumar92vk",
    repoUrl: "https://github.com/vijaykumar92vk",
    architecture: [
      "Frame-accurate React video compositions with spring and interpolate timing curves",
      "Reusable animated typography, transition scenes, and programmatic caption blocks",
      "AI-assisted creative coding setup combining Remotion CLI with local PowerShell workflows",
    ],
    codeSnippet: `const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const reveal = spring({ frame, fps, config: { damping: 16 } });
return <Title style={{ transform: \`translateY(\${(1 - reveal) * 40}px)\` }} />;`,
    previewStyle: "engine",
  },
  {
    id: "automated-video-workflow",
    title: "Automated Video Editing Workflow Exploration",
    tagline:
      "Researching AI-powered long-form analysis, clipping & caption automation",
    description:
      "Exploring end-to-end creative automation systems designed to eliminate repetitive editing tasks—identifying engaging moments in long-form YouTube videos, selecting short-form clips, adding captions, and rendering programmatically.",
    category: "AI & Creative Automation",
    year: "2026",
    status: "Ongoing",
    size: "medium",
    accent: "lime",
    highlights: [
      { label: "Status", value: "Ongoing" },
      { label: "Focus", value: "Long → Shorts" },
      { label: "Goal", value: "Auto Pipeline" },
    ],
    stack: [
      "AI Workflows",
      "Remotion",
      "YouTube API Concepts",
      "Python",
      "Automation",
    ],
    liveUrl: "https://github.com/vijaykumar92vk",
    repoUrl: "https://github.com/vijaykumar92vk",
    architecture: [
      "Exploring long-form YouTube video parsing and highlight-moment detection concepts",
      "Designing automated vertical clip extraction + kinetic caption overlay pipelines",
      "Bridging AI-assisted software workflows with creator post-production tools",
    ],
    codeSnippet: `// Long-term automated creator pipeline concept
const highlights = analyzeTranscript(videoStream);
const shorts = highlights.map((h) => composeRemotionShort(h, { captions: true }));`,
    previewStyle: "ai",
  },
  {
    id: "two-worlds-portfolio",
    title: "Two Worlds — Interactive Dual-Identity Portfolio",
    tagline: "3D mosaic portrait gateway, Three.js robot guide & dual Build/Create realms",
    description:
      "Personal multi-disciplinary portfolio engineered to showcase both software engineering and content creation in distinct interactive worlds—featuring a 3D mosaic portrait, animated square corridor, and interactive WebGL robot.",
    category: "Creative Engineering",
    year: "2026",
    status: "Completed",
    size: "compact",
    accent: "cyan",
    highlights: [
      { label: "Status", value: "Completed" },
      { label: "Realms", value: "Build × Create" },
      { label: "3D / Motion", value: "Three.js + GSAP" },
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Three.js",
      "Framer Motion",
      "Tailwind CSS",
    ],
    liveUrl: "https://github.com/vijaykumar92vk/vijayportfolio",
    repoUrl: "https://github.com/vijaykumar92vk/vijayportfolio",
    architecture: [
      "Real-time 3D mosaic portrait & 1:1 perspective square-grid corridor on HTML5 Canvas",
      "Articulated Three.js matte studio robot with dimensional portal pull-in transition",
      "Separate /dev and /create routes with smooth custom CMD and Film Reel cursor",
    ],
    codeSnippet: `const robot = createStudioRobot();
robot.updateFace("code", pointer.cx, pointer.cy, blink);`,
    previewStyle: "design",
  },
  {
    id: "dsa-problem-solving",
    title: "C++ & Python Problem-Solving Practice",
    tagline: "Strengthening core Data Structures, Algorithms & CS foundations",
    description:
      "Consistent algorithmic and foundational programming practice across C++ and Python—focusing on arrays, strings, functions, logic building, OOP principles, and DBMS/SQL fundamentals.",
    category: "Computer Science Fundamentals",
    year: "2025—26",
    status: "Ongoing",
    size: "compact",
    accent: "lime",
    highlights: [
      { label: "Status", value: "Ongoing" },
      { label: "Languages", value: "C++ · Python" },
      { label: "Core", value: "DSA · DBMS" },
    ],
    stack: ["C++", "Python", "DSA", "DBMS", "SQL", "OOP"],
    liveUrl: "https://github.com/vijaykumar92vk",
    repoUrl: "https://github.com/vijaykumar92vk",
    architecture: [
      "Core C++ practice covering arrays, strings, loops, functions, and DSA patterns",
      "Python scripting fundamentals and structured problem-solving workflows",
      "Relational database modeling and SQL querying alongside coursework",
    ],
    codeSnippet: `// Strengthening DSA fundamentals in C++
int binarySearch(const vector<int>& a, int target) {
  int l = 0, r = (int)a.size() - 1;
  while (l <= r) { int m = l + (r - l) / 2; if (a[m] == target) return m; ... }
}`,
    previewStyle: "cli",
  },
];

export const SKILL_NODES: SkillNode[] = [
  // Orbit 1: Core Languages
  {
    id: "python",
    name: "Python",
    category: "languages",
    proficiency: "Working Knowledge",
    orbit: 1,
    angle: 20,
    tagline: "Core programming fundamentals, functions, iterations & problem-solving",
    subSkills: [
      "Variables & Data Types",
      "Conditionals & Loops",
      "Functions",
      "Problem-Solving",
    ],
  },
  {
    id: "cpp",
    name: "C++",
    category: "languages",
    proficiency: "Learning",
    orbit: 1,
    angle: 140,
    tagline: "Foundational C++ programming, arrays, strings & ongoing DSA practice",
    subSkills: [
      "Fundamentals & Loops",
      "Functions",
      "Arrays & Strings",
      "DSA Practice",
    ],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "languages",
    proficiency: "Working Knowledge",
    orbit: 1,
    angle: 260,
    tagline: "Interactive web logic, DOM manipulation, events & dynamic frontend apps",
    subSkills: [
      "DOM Fundamentals",
      "Event Handling",
      "Dynamic Content",
      "Frontend Logic",
    ],
  },
  // Orbit 2: Frontend & Backend Web
  {
    id: "html5",
    name: "HTML5",
    category: "frontend",
    proficiency: "Proficient",
    orbit: 2,
    angle: 10,
    tagline: "Semantic markup, structured layouts, forms, links & multimedia",
    subSkills: ["Semantic HTML", "Forms & Inputs", "Multimedia", "Page Structure"],
  },
  {
    id: "css3",
    name: "CSS3",
    category: "frontend",
    proficiency: "Proficient",
    orbit: 2,
    angle: 72,
    tagline: "Responsive layouts with Flexbox, CSS Grid, typography & UI styling",
    subSkills: ["Flexbox", "CSS Grid", "Responsive Design", "Typography & Spacing"],
  },
  {
    id: "react",
    name: "React.js",
    category: "frontend",
    proficiency: "Working Knowledge",
    orbit: 2,
    angle: 134,
    tagline: "Component-based UI architecture, reusable components, props & state",
    subSkills: [
      "Component Architecture",
      "Props & State",
      "Interactive UIs",
      "Reusable Components",
    ],
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    proficiency: "Learning",
    orbit: 2,
    angle: 196,
    tagline: "Server-side JavaScript fundamentals, packages & backend setup",
    subSkills: ["Server-side JS", "npm Packages", "App Setup", "MERN Track"],
  },
  {
    id: "express",
    name: "Express.js",
    category: "backend",
    proficiency: "Learning",
    orbit: 2,
    angle: 258,
    tagline: "Backend API routing, request/response handling & server development",
    subSkills: ["REST Routing", "API Fundamentals", "Req/Res Handling", "Servers"],
  },
  {
    id: "sqlite",
    name: "SQLite / SQL",
    category: "backend",
    proficiency: "Working Knowledge",
    orbit: 2,
    angle: 318,
    tagline: "Relational tables, SQL queries, data storage & DBMS integration",
    subSkills: ["Tables & Records", "SQL Queries", "DBMS Basics", "DB Integration"],
  },
  // Orbit 3: CS/AI Foundations & Developer / Creative Tools
  {
    id: "dsa-cs",
    name: "DSA & OOP",
    category: "cs_ai",
    proficiency: "Learning",
    orbit: 3,
    angle: 30,
    tagline: "Data Structures, Algorithms, Object-Oriented Programming & logic",
    subSkills: ["DSA Practice", "OOP Fundamentals", "DBMS", "Logical Reasoning"],
  },
  {
    id: "ai-ml",
    name: "AI & ML",
    category: "cs_ai",
    proficiency: "Exploring",
    orbit: 3,
    angle: 95,
    tagline: "B.Tech AI & ML foundations, AI-assisted coding & creative automation",
    subSkills: [
      "AI/ML Foundations",
      "AI-Assisted Coding",
      "Creative Automation",
      "Workflow Design",
    ],
  },
  {
    id: "git-github",
    name: "Git & GitHub",
    category: "tools",
    proficiency: "Working Knowledge",
    orbit: 3,
    angle: 160,
    tagline: "Version control workflows, Git Bash, PowerShell & VS Code",
    subSkills: ["Git & GitHub", "Git Bash", "PowerShell", "VS Code & npm"],
  },
  {
    id: "remotion",
    name: "Remotion",
    category: "tools",
    proficiency: "Exploring",
    orbit: 3,
    angle: 225,
    tagline: "Programmatic React video creation, motion timing & automated edits",
    subSkills: [
      "React Compositions",
      "Animated Typography",
      "Scene Timing",
      "Auto Clipping Vision",
    ],
  },
  {
    id: "antigravity",
    name: "Antigravity & MERN",
    category: "tools",
    proficiency: "Exploring",
    orbit: 3,
    angle: 295,
    tagline: "AI-powered development workflows & full-stack MongoDB/MERN exploration",
    subSkills: [
      "Google Antigravity",
      "MongoDB Exploration",
      "AI Coding Workflows",
      "YouTube API Concepts",
    ],
  },
];

export const CURRENTLY_EXPLORING = [
  "Full-stack web application development (MERN & SQLite)",
  "Strengthening C++ and Data Structures & Algorithms (DSA)",
  "Practical AI & Machine Learning foundations",
  "AI-assisted development workflows with Google Antigravity",
  "Programmatic video generation with Remotion & React",
  "Automated long-form to short-form video clipping & captions",
  "End-to-end creative editing automation pipelines",
  "Combining software engineering with digital media production",
];

export const CAREER_GOALS = {
  shortTerm: [
    "Build a strong, credible full-stack software development portfolio",
    "Complete practical full-stack web apps & strengthen C++ / DSA",
    "Gain hands-on experience in AI/ML & grow GitHub / LinkedIn presence",
    "Secure a Software Engineering, AI/ML, or Creative Tech internship",
  ],
  longTerm: [
    "Grow into a skilled software engineer building real-world AI products",
    "Build complete video editing automation systems—auto highlight detection, clipping, captions & publish-ready rendering",
    "Create developer & creator tools at the intersection of engineering, AI, and visual storytelling",
  ],
};

export const SHOWREEL_CHAPTERS = [
  {
    time: 0,
    label: "00:00  TRAVEL FILMMAKING",
    scene: "First Solo Ride at 18 (Western Ghats) & South Goa cinematic vlog",
  },
  {
    time: 12,
    label: "00:12  ENGINEERING LIFE SERIES",
    scene: "Student stories, college experiences & personal growth narratives",
  },
  {
    time: 24,
    label: "00:24  NIAT MEDIA CLUB & EVENTS",
    scene: "Frame Fest, The Creator Experience & campus promotional reels",
  },
  {
    time: 36,
    label: "00:36  MOTION & CODE EXPERIMENTS",
    scene: "Premiere Pro, After Effects, DaVinci Resolve & Remotion animations",
  },
];

export const CREATOR_PROJECTS: CreatorProject[] = [
  {
    id: "solo-ride-18",
    title: "First Solo Ride at 18 – Travel Film",
    category: "Travel Film",
    status: "Completed",
    format: "Long-Form Travel Film",
    year: "2026",
    highlightTag: "Mangalore → Western Ghats",
    thumbnail: "/images/thumb-doc-final.jpg",
    palette: ["#FF6B35", "#FF2E88"],
    scenes: [
      {
        time: "00:00",
        label: "Departure from Mangalore",
        hue: "from-[#FF6B35]/70 to-[#0A0A0A]",
        caption: "Early-morning solo motorcycle departure & personal monologue setup",
      },
      {
        time: "03:20",
        label: "Sowtadka Ganapathi Temple",
        hue: "from-[#FF2E88]/60 to-[#0A0A0A]",
        caption: "Atmospheric establishing B-roll & natural ambient sound design",
      },
      {
        time: "07:45",
        label: "Western Ghats Roads",
        hue: "from-[#00E5FF]/55 to-[#0A0A0A]",
        caption: "Cinematic riding sequences, unexpected challenges & solo reflections",
      },
      {
        time: "11:10",
        label: "Journey Takeaway",
        hue: "from-[#FF6B35]/65 to-[#0A0A0A]",
        caption: "Closing narrative reflection on independence and solo exploration",
      },
    ],
    tools: ["Premiere Pro", "DaVinci Resolve", "Sound Design"],
    skillsDemonstrated: [
      "Cinematography",
      "Travel Filmmaking",
      "B-roll Shooting",
      "Sound Design",
      "Narrative Storytelling",
      "Solo Production",
    ],
    summary:
      "A personal travel film documenting a solo motorcycle ride from Mangalore through Sowtadka Ganapathi Temple and the Western Ghats—capturing travel challenges, independent exploration, and raw storytelling.",
  },
  {
    id: "south-goa-vlog",
    title: "South Goa – Cinematic Travel Vlog",
    category: "Travel Film",
    status: "Completed",
    format: "Cinematic YouTube Vlog",
    year: "2026",
    highlightTag: "Offbeat South Goa",
    thumbnail: "/images/thumb-setup-final.jpg",
    palette: ["#FF2E88", "#00E5FF"],
    scenes: [
      {
        time: "00:00",
        label: "Offbeat Arrival",
        hue: "from-[#FF2E88]/65 to-[#0A0A0A]",
        caption: "Visual opener contrasting quiet South Goa paths with coastal light",
      },
      {
        time: "04:15",
        label: "Location Exploration",
        hue: "from-[#FF6B35]/65 to-[#0A0A0A]",
        caption: "Discovering lesser-known spots through paced B-roll montages",
      },
      {
        time: "08:50",
        label: "Color & Audio Mood",
        hue: "from-[#00E5FF]/60 to-[#0A0A0A]",
        caption: "Warm sunset color grading synced with layered travel soundscapes",
      },
      {
        time: "12:30",
        label: "Story Wrap",
        hue: "from-[#FF2E88]/60 to-[#0A0A0A]",
        caption: "Long-form YouTube visual storytelling & reflective outro",
      },
    ],
    tools: ["Premiere Pro", "DaVinci Resolve", "Photoshop"],
    skillsDemonstrated: [
      "Travel Cinematography",
      "B-roll Production",
      "Color Grading",
      "Audio Design",
      "Long-Form YouTube Editing",
    ],
    summary:
      "A cinematic travel vlog exploring lesser-known corners of South Goa, focused on visual storytelling, location discovery, rich color grading, and immersive long-form YouTube pacing.",
  },
  {
    id: "engineering-life-series",
    title: "Engineering Life – Content Series",
    category: "Content Series",
    status: "Ongoing",
    format: "YouTube & Reels Series",
    year: "2025—26",
    highlightTag: "Student Stories & Growth",
    thumbnail: "/images/thumb-doc-final.jpg",
    palette: ["#FF6B35", "#FF2E88"],
    scenes: [
      {
        time: "00:00",
        label: "First-Year Realities",
        hue: "from-[#FF2E88]/65 to-[#0A0A0A]",
        caption: "Honest talking-head breakdowns of new-gen engineering college life",
      },
      {
        time: "03:10",
        label: "Confidence & Communication",
        hue: "from-[#FF6B35]/60 to-[#0A0A0A]",
        caption: "Practical student advice on speaking up, networking & personal growth",
      },
      {
        time: "06:40",
        label: "Challenges & Experiments",
        hue: "from-[#00E5FF]/55 to-[#0A0A0A]",
        caption: "Documenting real campus experiments, wins & honest lessons learned",
      },
      {
        time: "09:15",
        label: "Community Takeaway",
        hue: "from-[#FF2E88]/60 to-[#0A0A0A]",
        caption: "Relatable storytelling built for college students and young creators",
      },
    ],
    tools: ["Premiere Pro", "CapCut", "Canva"],
    skillsDemonstrated: [
      "Scriptwriting",
      "Talking-Head Presentation",
      "Communication",
      "Content Strategy",
      "Audience Understanding",
    ],
    summary:
      "An ongoing collection of relatable, practical videos documenting engineering college life, student communication, building confidence, personal growth, and lessons learned on campus.",
  },
  {
    id: "college-event-media",
    title: "College Event Media Production",
    category: "Event Media",
    status: "Ongoing",
    format: "Event Reels & Coverage",
    year: "2026",
    highlightTag: "NIAT Mangalore Media Club",
    thumbnail: "/images/thumb-setup-final.jpg",
    palette: ["#FF2E88", "#FF6B35"],
    scenes: [
      {
        time: "00:00",
        label: "Event Announcements",
        hue: "from-[#FF2E88]/70 to-[#0A0A0A]",
        caption: "High-energy promotional teaser reels & event announcement creatives",
      },
      {
        time: "00:20",
        label: "Frame Fest Coverage",
        hue: "from-[#FF6B35]/65 to-[#0A0A0A]",
        caption: "Student filmmaking & photography highlights captured live",
      },
      {
        time: "00:45",
        label: "The Creator Experience",
        hue: "from-[#00E5FF]/60 to-[#0A0A0A]",
        caption: "YSET Auditorium reels challenge & cinematic photography contest",
      },
      {
        time: "01:10",
        label: "Social Rollout",
        hue: "from-[#FF2E88]/65 to-[#0A0A0A]",
        caption: "Coordinated campus social media campaign (~1.5L 7-day reach)",
      },
    ],
    tools: ["Premiere Pro", "CapCut", "Photoshop", "Canva"],
    skillsDemonstrated: [
      "Event Coverage",
      "Photography & Videography",
      "Promotional Reels",
      "Creative Direction",
      "Media Coordination",
    ],
    summary:
      "End-to-end event videography, photography, promotional reels, and social media coordination for NIAT Mangalore activities, workshops, Frame Fest, and The Creator Experience.",
  },
  {
    id: "motion-editing-experiments",
    title: "Motion Graphics & Editing Experiments",
    category: "Motion & Design",
    status: "Experimental",
    format: "Motion Design & VFX",
    year: "2026",
    highlightTag: "After Effects × Remotion",
    thumbnail: "/images/thumb-motion-final.jpg",
    palette: ["#FF2E88", "#00E5FF"],
    scenes: [
      {
        time: "00:00",
        label: "Animated Typography",
        hue: "from-[#FF2E88]/70 to-[#0A0A0A]",
        caption: "Kinetic title sequences and rhythm-synced typography motion tests",
      },
      {
        time: "00:18",
        label: "Transitions & Compositing",
        hue: "from-[#00E5FF]/65 to-[#0A0A0A]",
        caption: "Seamless speed ramps, match cuts, and layered visual compositing",
      },
      {
        time: "00:35",
        label: "Sound-Driven Pacing",
        hue: "from-[#FF6B35]/65 to-[#0A0A0A]",
        caption: "Audio synchronization with risers, foley hits, and beat cuts",
      },
      {
        time: "00:52",
        label: "Code-Driven Motion",
        hue: "from-[#FF2E88]/65 to-[#0A0A0A]",
        caption: "Bridging After Effects intuition with Remotion React compositions",
      },
    ],
    tools: ["After Effects", "Premiere Pro", "Remotion"],
    skillsDemonstrated: [
      "Motion Graphics",
      "Animated Typography",
      "Video Compositing",
      "Transitions & VFX",
      "Sound Design",
    ],
    summary:
      "Creative experiments exploring animated typography, video compositing, custom transitions, visual effects, and rhythmic sound design across After Effects, Premiere Pro, and Remotion.",
  },
  {
    id: "thumbnail-visual-design",
    title: "Thumbnail & Visual Design Collection",
    category: "Motion & Design",
    status: "Ongoing",
    format: "Thumbnails & Posters",
    year: "2025—26",
    highlightTag: "Photoshop & Canva",
    thumbnail: "/images/thumb-motion-final.jpg",
    palette: ["#FF6B35", "#FF2E88"],
    scenes: [
      {
        time: "01",
        label: "YouTube Thumbnails",
        hue: "from-[#FF6B35]/70 to-[#0A0A0A]",
        caption: "Clear focal subjects, strong visual hierarchy & bold typography",
      },
      {
        time: "02",
        label: "Event Posters",
        hue: "from-[#FF2E88]/65 to-[#0A0A0A]",
        caption: "Campus event promotional posters for Frame Fest & workshops",
      },
      {
        time: "03",
        label: "Social Creatives",
        hue: "from-[#00E5FF]/60 to-[#0A0A0A]",
        caption: "Cohesive Instagram carousels, announcements & brand layouts",
      },
      {
        time: "04",
        label: "Color & Composition",
        hue: "from-[#FF6B35]/65 to-[#0A0A0A]",
        caption: "Balancing color contrast and legibility across mobile feeds",
      },
    ],
    tools: ["Adobe Photoshop", "Canva"],
    skillsDemonstrated: [
      "YouTube Thumbnail Design",
      "Poster Design",
      "Typography & Hierarchy",
      "Color Theory",
      "Visual Branding",
    ],
    summary:
      "A growing graphic design collection covering YouTube thumbnails, college event posters, promotional graphics, and social media visual branding built in Photoshop and Canva.",
  },
];

export const THUMBNAIL_CASES: ThumbnailCase[] = [
  {
    id: "case-travel-grade",
    title: "Travel Film & Documentary Color Grade",
    context: "Solo Ride & South Goa Visual Packaging",
    focusLabel: "Color Theory & Contrast",
    status: "Completed",
    rawImage: "/images/thumb-doc-raw.jpg",
    finalImage: "/images/thumb-doc-final.jpg",
    overlayHeadline: "FIRST SOLO RIDE AT 18",
    overlayBadge: "TRAVEL FILM",
    notes: [
      "Transforms flat ungraded footage into rich warm-key / cool-shadow cinematic mood",
      "Strong subject separation and focal lighting keep the frame readable at small mobile sizes",
      "Paired with crisp, minimal display typography for instant narrative curiosity",
    ],
  },
  {
    id: "case-creator-setup",
    title: "Creator & Tech Storytelling Packaging",
    context: "YouTube Thumbnail & Series Branding",
    focusLabel: "Hierarchy & Composition",
    status: "Ongoing",
    rawImage: "/images/thumb-setup-raw.jpg",
    finalImage: "/images/thumb-setup-final.jpg",
    overlayHeadline: "ENGINEERING × CREATING",
    overlayBadge: "YOUTUBE SERIES",
    notes: [
      "Cleaned lighting balance and accent rim highlights direct the viewer's eye cleanly",
      "Structured rule-of-thirds composition leaves clear negative space for headline text",
      "Crafted in Adobe Photoshop & DaVinci Resolve for consistent channel identity",
    ],
  },
  {
    id: "case-motion-lab",
    title: "Motion Graphics & Visual Experiments",
    context: "After Effects & Programmatic Visual Studies",
    focusLabel: "Lighting & Visual Polish",
    status: "Experimental",
    rawImage: "/images/thumb-motion-raw.jpg",
    finalImage: "/images/thumb-motion-final.jpg",
    overlayHeadline: "CODE MEETS MOTION",
    overlayBadge: "MOTION LAB",
    notes: [
      "Illustrates progression from raw structural layout to finished high-contrast visual polish",
      "Explores depth, specular reflections, and bold typography balance for social creatives",
      "Used across motion tests, event teasers, and creative tech experimentation",
    ],
  },
];

export const VERTICAL_REELS: VerticalReel[] = [
  {
    id: "reel-solo-ride",
    title: "First Solo Ride at 18 — Western Ghats Cut",
    hook: "Packing a camera, hitting the road solo from Mangalore, and capturing the journey.",
    platform: "Reels",
    categoryTag: "Travel Filmmaking",
    status: "Completed",
    duration: "0:32",
    accent: "#FF6B35",
    secondary: "#FF2E88",
    thumbnail: "/images/thumb-doc-final.jpg",
    beats: ["Departure", "Temple Stop", "Ghat Roads", "Reflection"],
  },
  {
    id: "reel-south-goa",
    title: "South Goa — Hidden Trails & Color Grade",
    hook: "Documenting quiet South Goa frames with B-roll pacing and warm cinema color.",
    platform: "Shorts",
    categoryTag: "Travel Vlog",
    status: "Completed",
    duration: "0:38",
    accent: "#FF2E88",
    secondary: "#00E5FF",
    thumbnail: "/images/thumb-setup-final.jpg",
    beats: ["Establisher", "B-Roll Cuts", "Color Grade", "Audio Mix"],
  },
  {
    id: "reel-creator-exp",
    title: "A Day in a Life — The Creator Experience",
    hook: "15–30s Reels challenge format organized at YSET Auditorium for NIAT Media Club.",
    platform: "Reels",
    categoryTag: "NIAT Media Club",
    status: "Completed",
    duration: "0:28",
    accent: "#FF2E88",
    secondary: "#FF6B35",
    thumbnail: "/images/thumb-setup-final.jpg",
    beats: ["Challenge Brief", "Campus Shoot", "Fast Cuts", "Winners"],
  },
  {
    id: "reel-eng-life",
    title: "Engineering Life — Lessons From Year One",
    hook: "Confidence, communication, and real student takeaways from 1st-year engineering.",
    platform: "Shorts",
    categoryTag: "College Series",
    status: "Ongoing",
    duration: "0:42",
    accent: "#FF6B35",
    secondary: "#FF2E88",
    thumbnail: "/images/thumb-doc-final.jpg",
    beats: ["Hook", "Real Story", "Key Lesson", "Takeaway"],
  },
  {
    id: "reel-remotion",
    title: "Programmatic Motion — Remotion × React Test",
    hook: "Animating typography and scene transitions purely through code & creative workflows.",
    platform: "Reels",
    categoryTag: "Creative Tech",
    status: "Experimental",
    duration: "0:25",
    accent: "#00E5FF",
    secondary: "#FF2E88",
    thumbnail: "/images/thumb-motion-final.jpg",
    beats: ["React Scene", "Spring Timing", "Typography", "Render Out"],
  },
];

export const CREATOR_METRICS = [
  {
    label: "7-Day Media Club Reach",
    value: 1.5,
    suffix: "L+",
    detail: "NIAT Mangalore Media social reach (reported dashboard)",
    spark: [12, 24, 42, 68, 95, 128, 150],
  },
  {
    label: "YouTube Watch Hours",
    value: 1782,
    suffix: "",
    detail: "Vijay Kumar channel (Oct 2026 baseline)",
    spark: [220, 410, 680, 940, 1240, 1520, 1782],
  },
  {
    label: "YouTube Subscribers",
    value: 890,
    suffix: "",
    detail: "College, travel & creative content (Oct 2026)",
    spark: [110, 210, 340, 490, 620, 760, 890],
  },
  {
    label: "Instagram Followers",
    value: 625,
    suffix: "",
    detail: "@92vijaykumarvk Reels & storytelling (Oct 2026)",
    spark: [90, 165, 250, 340, 445, 540, 625],
  },
];

export const CREATIVE_SKILL_GROUPS = [
  {
    title: "Video Editing & Post-Production",
    tools: [
      { name: "Adobe Premiere Pro", level: "Proficient" as SkillLevel },
      { name: "CapCut", level: "Proficient" as SkillLevel },
      { name: "DaVinci Resolve", level: "Working Knowledge" as SkillLevel },
      { name: "Adobe After Effects", level: "Working Knowledge" as SkillLevel },
    ],
    skills: [
      "Video Editing & Sequencing",
      "Cinematic Storytelling",
      "Color Correction & Grading",
      "Sound Design & Audio Sync",
      "Motion Graphics & Animated Typography",
      "Transitions & Visual Effects",
      "B-Roll Cinematography",
      "YouTube, Reels & Shorts Workflows",
    ],
  },
  {
    title: "Graphic Design & Visual Branding",
    tools: [
      { name: "Adobe Photoshop", level: "Proficient" as SkillLevel },
      { name: "Canva", level: "Proficient" as SkillLevel },
    ],
    skills: [
      "YouTube Thumbnail Design",
      "Poster & Event Promotional Graphics",
      "Social Media Creatives",
      "Visual Hierarchy & Composition",
      "Typography & Color Theory",
      "Visual Branding",
    ],
  },
  {
    title: "Content Creation & Strategy",
    tools: [
      { name: "YouTube (Vijay Kumar)", level: "Working Knowledge" as SkillLevel },
      { name: "Instagram (@92vijaykumarvk)", level: "Working Knowledge" as SkillLevel },
    ],
    skills: [
      "Content Ideation & Scriptwriting",
      "Travel Vlogging & Talking-Head Videos",
      "Educational & College Lifestyle Series",
      "Audience Engagement & Retention",
      "Social Media Management & Analytics",
      "Personal Branding",
    ],
  },
];

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    id: "niat-media-vp",
    organization: "NIAT Mangalore Media Club",
    role: "Vice President",
    year: "2026",
    highlight: "2–3 creative campus activities per month",
    responsibilities: [
      "Helped lead and coordinate the media club alongside the club president and core team.",
      "Planned and conducted approximately 2–3 creative filmmaking, photography, and media activities each month.",
      "Coordinated photography/videography coverage, event promotions, and student participation across campus.",
    ],
  },
  {
    id: "niat-social-media",
    organization: "NIAT Mangalore Media",
    role: "Social Media Management & Production",
    year: "2026",
    highlight: "~1.5 Lakh reach in 7 days",
    responsibilities: [
      "Managed social media content planning, promotional reel creation, event announcements, and workshop coverage.",
      "Coordinated publishing schedules, digital media workflows, and audience engagement—achieving ~1.5 lakh social reach in seven days.",
    ],
  },
];

export const MAJOR_EVENTS: MajorEvent[] = [
  {
    id: "creator-experience",
    name: "The Creator Experience",
    date: "August 27, 2026",
    venue: "B Block, 4th Floor Auditorium, YSET",
    budget: "~₹1,800 prize budget",
    summary:
      "Campus creator showcase designed to spark hands-on short-form storytelling and visual craft among engineering students.",
    activities: [
      "Planned the 'A Day in a Life' 15–30 second Reels challenge format",
      "Coordinated a cinematic photography contest & live event execution",
      "Managed event promotion, student participation, and prize coordination",
    ],
  },
  {
    id: "frame-fest",
    name: "Frame Fest",
    date: "2026",
    venue: "NIAT Mangalore",
    summary:
      "Creative media-focused campus festival celebrating student filmmaking, photography, and visual storytelling.",
    activities: [
      "Encouraged active student participation in filmmaking and photography",
      "Coordinated creative challenge tracks, media coverage, and event execution",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "grit-2026",
    title: "GRIT Award 2026",
    category: "Content Creation Category",
    year: "2026",
    detail: "Recognized for consistency and sustained growth in content creation.",
    world: "creator",
  },
  {
    id: "niat-creator-fest",
    title: "NIAT Creator Fest – Hyderabad",
    category: "Selected Participant · 3-Day Workshop",
    year: "2026",
    detail:
      "Selected for a 3-day creator workshop in Hyderabad; interacted with creators including Tharun Speaks and Amit Sai D.",
    world: "creator",
  },
  {
    id: "outreach-excellence",
    title: "Outreach Excellence Award",
    category: "Outreach & Community",
    year: "2026",
    detail: "Recognized for high-impact campus outreach and promotional initiatives.",
    world: "hybrid",
  },
  {
    id: "digital-engagement",
    title: "Digital Engagement Award",
    category: "Digital Media",
    year: "2026",
    detail:
      "Recognized for driving digital audience engagement and media contributions.",
    world: "creator",
  },
  {
    id: "content-creator-award",
    title: "Content Creator Award",
    category: "Creative Production",
    year: "2026",
    detail: "Recognition for original video storytelling and consistent media creation.",
    world: "creator",
  },
  {
    id: "event-organiser-award",
    title: "Event Organiser Award",
    category: "Leadership & Execution",
    year: "2026",
    detail:
      "Recognized for planning and executing flagship student media events.",
    world: "hybrid",
  },
];

export const SOFT_SKILLS = [
  "Leadership",
  "Team Management",
  "Communication",
  "Public Speaking",
  "Creative Thinking",
  "Problem-Solving",
  "Project Management",
  "Time Management",
  "Collaboration",
  "Adaptability",
  "Presentation Skills",
  "Storytelling",
  "Event Coordination",
  "Content Strategy",
  "Decision-Making",
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "YEAR 01",
    world: "dev",
    title: "Engineering Foundations",
    subtitle: "NIAT × Yenepoya · B.Tech CSE (AI & ML)",
    description:
      "Built strong foundational fluency in Python, C++, HTML5, CSS3, JavaScript, engineering mathematics, computer science fundamentals, and structured problem-solving.",
    highlights: ["Python & C++", "HTML5 · CSS3 · JS", "CS & Problem-Solving"],
  },
  {
    year: "YEAR 02",
    world: "dev",
    title: "Full-Stack & AI/ML Track",
    subtitle: "Software Development, DSA, DBMS & CCBP",
    description:
      "Expanded into React.js, Node.js, Express.js, SQLite, Data Structures & Algorithms, DBMS, MERN stack exploration, and Artificial Intelligence & Machine Learning foundations.",
    highlights: ["React · Node · Express", "DSA · DBMS · SQLite", "AI & ML Foundations"],
  },
  {
    year: "2025—26",
    world: "creator",
    title: "Visual Storytelling & Personal Brand",
    subtitle: "YouTube (Vijay Kumar) · Instagram (@92vijaykumarvk)",
    description:
      "Produced travel films including First Solo Ride at 18 and South Goa Cinematic Vlog alongside the Engineering Life content series for students and young creators.",
    highlights: ["Travel Filmmaking", "Engineering Life Series", "Premiere · Resolve · AE"],
  },
  {
    year: "2026",
    world: "creator",
    title: "Media Leadership & Recognition",
    subtitle: "Vice President · NIAT Mangalore Media Club",
    description:
      "Co-led campus media operations, organized Frame Fest & The Creator Experience, drove ~1.5L 7-day social reach, earned GRIT Award 2026, and attended NIAT Creator Fest Hyderabad.",
    highlights: ["GRIT Award 2026", "NIAT Creator Fest Hyd", "~1.5L 7-Day Reach"],
  },
  {
    year: "NOW & NEXT",
    world: "hybrid",
    title: "Engineering × Creative Automation",
    subtitle: "Remotion · AI Workflows · Programmatic Video",
    description:
      "Combining software engineering, AI, and visual media—exploring Google Antigravity, Remotion programmatic video generation, and automated long-form-to-Shorts editing pipelines.",
    highlights: ["Remotion + React", "AI Editing Pipelines", "Build × Create"],
  },
];
