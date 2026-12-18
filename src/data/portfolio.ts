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
  reelUrl?: string;
  instagramId?: string;
  beats: string[];
}

export interface YouTubeVideoItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  year: string;
  status: ProjectStatus;
  format: string;
  duration: string;
  highlightTag: string;
  thumbnail: string;
  youtubeId?: string;
  watchUrl: string;
  tools: string[];
  highlights: { label: string; value: string }[];
  scenes: { time: string; label: string; caption: string }[];
  skillsDemonstrated: string[];
}

export interface CreativeSkillNode {
  id: string;
  name: string;
  category: "storytelling" | "editing" | "thumbnails" | "strategy" | "ai_workflow";
  proficiency: SkillLevel;
  tagline: string;
  subSkills: string[];
}

export interface AIWorkflowStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  summary: string;
  tools: string[];
  output: string;
}

export interface CreatorMomentPhoto {
  id: string;
  src: string;
  title: string;
  tag: string;
  caption: string;
  objectPosition?: string;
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
  email: "viijaykumar92vk92@gmail.com",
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
    "Social Media Strategist",
    "Media Club President",
    "Content Creator & Storyteller",
    "AI Video Workflow Builder",
  ],
  positioningStatement:
    "I'm a Computer Science Engineering student, developer, and social media strategist at NIAT Mangalore exploring the intersection of software engineering, AI video workflows, and visual storytelling. As Media Club President, I manage campus media pages, host content creation and communication events, and help students build strong content profiles.",
  introduction:
    "I'm a second-year Computer Science Engineering student specializing in AI & ML at NIAT × Yenepoya. Alongside engineering, I serve as Media Club President of NIAT Mangalore campus, handle the NIAT Mangalore media page and AWS Student Builder Group campus page, and craft high-retention stories through scripting, thumbnails, video editing, and end-to-end AI video workflows.",
  availability:
    "Open to SWE / AI-ML internships, social media strategy & creative collaborations",
  socials: {
    github: "https://github.com/vijaykumar92vk",
    youtube: "https://www.youtube.com/@Vijaykumar92vk",
    instagram: "https://instagram.com/92vijaykumarvk",
    linkedin: "https://linkedin.com",
  },
  resume: {
    title:
      "B.Tech CSE (AI & ML) Student · Social Media Strategist · Media Club President",
    summary:
      "Second-year CSE (AI & ML) student at NIAT × Yenepoya combining full-stack web development and AI video editing automation with social media strategy, storytelling, scripting, thumbnail design, and campus leadership as Media Club President.",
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
        role: "Media Club President & Social Media Strategist",
        org: "NIAT Mangalore Media Club · NIAT Mangalore Media · AWS Student Builder Group",
        bullets: [
          "Lead the NIAT Mangalore Media Club as President—covering and conducting campus events on content creation, communication in content creation, and helping students build their content profiles.",
          "Manage social media marketing and page strategy for the NIAT Mangalore media page and the AWS Student Builder Group on campus.",
          "Organized flagship events including Frame Fest and The Creator Experience—driving ~1.5 lakh social media reach in seven days.",
        ],
      },
      {
        period: "Ongoing",
        role: "Content Creator, Storyteller & AI Video Workflow Builder",
        org: "YouTube (@Vijaykumar92vk) & Instagram (@92vijaykumarvk)",
        bullets: [
          "Produced travel films and campus vlogs with strong focus on storytelling, scripting, thumbnail design, and audience communication.",
          "Currently building an end-to-end AI video making and editing workflow; honored with the GRIT Content Creator Award, Outreach Excellence Award, and Strategic Leadership Award.",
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

export const CREATOR_EXPLORING = [
  "AI video making & complete editing workflow automation",
  "High-retention storytelling & narrative scriptwriting",
  "Click-worthy YouTube thumbnail packaging & contrast",
  "Communication in content creation & on-camera confidence",
  "Helping students build their personal content profiles",
  "Social media marketing & growth strategy for NIAT Mangalore",
  "Community media storytelling for AWS Student Builder Group",
  "Programmatic motion & automated short-form clipping",
];

export const CREATOR_FOCUS_PILLARS: CreativeSkillNode[] = [
  // 01: Storytelling & Scripting
  {
    id: "storytelling",
    name: "Visual Storytelling",
    category: "storytelling",
    proficiency: "Proficient",
    tagline: "Structuring personal journeys, travel vlogs, and campus narratives that hold attention",
    subSkills: ["Narrative Arcs", "Hook Engineering", "Emotional Pacing", "Retention Beats"],
  },
  {
    id: "scripting",
    name: "Scripting & Ideation",
    category: "storytelling",
    proficiency: "Proficient",
    tagline: "Writing sharp spoken hooks, structured video outlines, and punchy reel scripts",
    subSkills: ["Opening Hooks", "Storyboarding", "CTA Flow", "Series Concepts"],
  },
  {
    id: "communication",
    name: "Communication in Content Creation",
    category: "storytelling",
    proficiency: "Working Knowledge",
    tagline: "On-camera clarity, confident delivery, and mentoring students to speak naturally",
    subSkills: ["On-Camera Delivery", "Voice Modulation", "Workshops", "Student Coaching"],
  },
  // 02: Video Editing & Color
  {
    id: "premiere",
    name: "Adobe Premiere Pro & CapCut",
    category: "editing",
    proficiency: "Proficient",
    tagline: "Long-form YouTube pacing, fast-cut Reels, sound design, and B-roll rhythm",
    subSkills: ["Timeline Sequencing", "Sound Design", "Speed Ramping", "Reels & Shorts"],
  },
  {
    id: "resolve-ae",
    name: "DaVinci Resolve & After Effects",
    category: "editing",
    proficiency: "Working Knowledge",
    tagline: "Cinematic color grading, kinetic typography, and clean motion compositing",
    subSkills: ["Color Grading", "Kinetic Type", "Motion Graphics", "Transitions"],
  },
  // 03: Thumbnails & Design
  {
    id: "thumbnails",
    name: "Thumbnail Strategy & Design",
    category: "thumbnails",
    proficiency: "Proficient",
    tagline: "Crafting bold visual contrast, curiosity gaps, and clean typography in Photoshop & Canva",
    subSkills: ["Subject Separation", "CTR Packaging", "Color Contrast", "Adobe Photoshop"],
  },
  {
    id: "posters",
    name: "Campus Event Branding",
    category: "thumbnails",
    proficiency: "Proficient",
    tagline: "Visual identities, posters, and announcements for NIAT Mangalore & AWS Student Builder Group",
    subSkills: ["Event Posters", "Social Carousels", "Canva Systems", "Visual Hierarchy"],
  },
  // 04: Social Strategy & Pages
  {
    id: "social-strategy",
    name: "Social Media Marketing & Strategy",
    category: "strategy",
    proficiency: "Proficient",
    tagline: "End-to-end content calendars, reel distribution, and audience growth (~1.5L 7-day reach)",
    subSkills: ["NIAT Mangalore Media", "AWS Student Builder Group", "Campaign Planning", "Analytics"],
  },
  {
    id: "content-profiles",
    name: "Student Content Profile Building",
    category: "strategy",
    proficiency: "Proficient",
    tagline: "Helping NIAT Mangalore students launch, position, and grow their creator presence",
    subSkills: ["Profile Audits", "Niche Positioning", "Content Events", "Peer Mentorship"],
  },
  // 05: AI Video Workflow
  {
    id: "ai-video-making",
    name: "AI Video Making & Editing Workflow",
    category: "ai_workflow",
    proficiency: "Exploring",
    tagline: "Currently building a complete AI-assisted video making, clipping, captioning & editing pipeline",
    subSkills: ["AI Scripting", "Long → Short Clipping", "Auto Captions", "Remotion + React"],
  },
  {
    id: "creative-automation",
    name: "Programmatic Motion & Tooling",
    category: "ai_workflow",
    proficiency: "Exploring",
    tagline: "Combining React/Remotion code compositions with traditional editing taste",
    subSkills: ["Remotion CLI", "Google Antigravity", "Python Pipelines", "Batch Rendering"],
  },
];

export const AI_VIDEO_WORKFLOW_STAGES: AIWorkflowStage[] = [
  {
    id: "stage-script",
    step: "01",
    title: "Ideation & Hook Scripting",
    subtitle: "Story-first prompts + retention structure",
    summary:
      "Turn raw ideas, campus stories, or travel footage notes into structured 3-act scripts with sharp first-3-second hooks and clear communication beats.",
    tools: ["Storytelling Frameworks", "AI Prompting", "Hook Matrix"],
    output: "Script + Beat Sheet",
  },
  {
    id: "stage-capture",
    step: "02",
    title: "Visual & AI Asset Generation",
    subtitle: "A-roll + B-roll + AI motion plates",
    summary:
      "Blend authentic camera footage with AI-generated visual sequences, motion backgrounds, and sound beds tailored to the narrative mood.",
    tools: ["Camera B-Roll", "AI Video Gen", "Soundscapes"],
    output: "Organized Media Bin",
  },
  {
    id: "stage-cut",
    step: "03",
    title: "Smart Rough Cut & Highlight Clipping",
    subtitle: "Long-form to high-retention short cuts",
    summary:
      "Detect high-energy moments, trim dead air automatically, and spin multi-platform vertical Reels/Shorts cuts from flagship YouTube timelines.",
    tools: ["Premiere Pro", "Auto-Highlight Logic", "Pacing Rules"],
    output: "Tight Timeline Cut",
  },
  {
    id: "stage-motion",
    step: "04",
    title: "Kinetic Captions & Color Finish",
    subtitle: "Remotion code motion + DaVinci grade",
    summary:
      "Layer programmatic React/Remotion typography, synchronized animated captions, transitions, and cohesive film color grading.",
    tools: ["Remotion", "After Effects", "DaVinci Resolve"],
    output: "Mastered 9:16 & 16:9",
  },
  {
    id: "stage-package",
    step: "05",
    title: "Thumbnail Packaging & Distribution",
    subtitle: "CTR-tested visuals + strategic rollout",
    summary:
      "Pair every export with a high-contrast thumbnail, title hook, and coordinated posting cadence across YouTube, Instagram, and campus pages.",
    tools: ["Photoshop", "Canva", "Platform Analytics"],
    output: "Publish-Ready Drop",
  },
];

export const YOUTUBE_VIDEOS: YouTubeVideoItem[] = [
  {
    id: "yt-4wCz9AOYxwo",
    title: "Watch This Before Your First Year Ends or Regret It",
    tagline: "Honest engineering student advice, communication & campus growth lessons",
    description:
      "Featured YouTube video covering key college lessons, communication mindset, and what first-year engineering students should act on early—built with strong hook scripting and retention pacing.",
    category: "Featured YouTube Video",
    year: "2026",
    status: "Completed",
    format: "YouTube Video",
    duration: "Featured",
    highlightTag: "First-Year Strategy & Story",
    thumbnail: "https://i.ytimg.com/vi/4wCz9AOYxwo/hqdefault.jpg",
    youtubeId: "4wCz9AOYxwo",
    watchUrl: "https://youtu.be/4wCz9AOYxwo?si=HC0R8jQ1qP2TchEY",
    tools: ["Storytelling", "Scripting", "Thumbnail Design", "Premiere Pro"],
    highlights: [
      { label: "Format", value: "YouTube" },
      { label: "Focus", value: "Story & Hook" },
      { label: "Channel", value: "@Vijaykumar92vk" },
    ],
    scenes: [
      {
        time: "00:00",
        label: "Opening Hook",
        caption: "Direct, curiosity-driven opening speaking straight to college students.",
      },
      {
        time: "02:15",
        label: "Core Reality Check",
        caption: "Breaking down communication, consistency, and building skills early.",
      },
      {
        time: "05:30",
        label: "Actionable Steps",
        caption: "Practical habits for projects, content creation, and campus growth.",
      },
      {
        time: "08:00",
        label: "Closing Takeaway",
        caption: "Memorable final beat designed for retention and student shares.",
      },
    ],
    skillsDemonstrated: [
      "Hook Scripting",
      "Communication in Content Creation",
      "Thumbnail Packaging",
      "Retention Editing",
    ],
  },
  {
    id: "yt-dQMmDN9ZgtU",
    title: "Featured YouTube Production #02",
    tagline: "Visual storytelling, scripted pacing & cinematic post-production",
    description:
      "Selected flagship YouTube video showcasing end-to-end production—from ideation, scripting, and thumbnail contrast to timeline pacing, sound design, and color grading.",
    category: "Featured YouTube Video",
    year: "2026",
    status: "Completed",
    format: "YouTube Video",
    duration: "Featured",
    highlightTag: "@Vijaykumar92vk",
    thumbnail: "https://i.ytimg.com/vi/dQMmDN9ZgtU/hqdefault.jpg",
    youtubeId: "dQMmDN9ZgtU",
    watchUrl: "https://youtu.be/dQMmDN9ZgtU?si=uRt230hvHjh_n2QC",
    tools: ["Premiere Pro", "DaVinci Resolve", "Photoshop", "Storytelling"],
    highlights: [
      { label: "Format", value: "YouTube" },
      { label: "Craft", value: "Edit & Grade" },
      { label: "Channel", value: "@Vijaykumar92vk" },
    ],
    scenes: [
      {
        time: "00:00",
        label: "Visual Cold Open",
        caption: "High-retention opening frame setting tone and curiosity.",
      },
      {
        time: "03:00",
        label: "Story Progression",
        caption: "Structured narrative beats supported by paced B-roll.",
      },
      {
        time: "06:40",
        label: "Audio & Color Mood",
        caption: "Layered sound design and cohesive color grading pass.",
      },
      {
        time: "09:30",
        label: "Outro & Packaging",
        caption: "Closing narrative wrap paired with high-contrast thumbnail design.",
      },
    ],
    skillsDemonstrated: [
      "Visual Storytelling",
      "B-Roll Sequencing",
      "Color Grading",
      "Thumbnail Design",
    ],
  },
  {
    id: "yt-JvOYXxSQArk",
    title: "Featured YouTube Production #03",
    tagline: "Campus creator storytelling, pacing & audience connection",
    description:
      "Featured YouTube upload blending relatable storytelling, clear on-camera communication, and sharp post-production crafted for young creators and students.",
    category: "Featured YouTube Video",
    year: "2026",
    status: "Completed",
    format: "YouTube Video",
    duration: "Featured",
    highlightTag: "@Vijaykumar92vk",
    thumbnail: "https://i.ytimg.com/vi/JvOYXxSQArk/hqdefault.jpg",
    youtubeId: "JvOYXxSQArk",
    watchUrl: "https://youtu.be/JvOYXxSQArk?si=lDs66QmOnKH5BFVa",
    tools: ["Scripting", "Premiere Pro", "Canva", "Sound Design"],
    highlights: [
      { label: "Format", value: "YouTube" },
      { label: "Focus", value: "Communication" },
      { label: "Channel", value: "@Vijaykumar92vk" },
    ],
    scenes: [
      {
        time: "00:00",
        label: "Intro Hook",
        caption: "Immediate framing of the video topic and viewer takeaway.",
      },
      {
        time: "02:45",
        label: "Key Narrative",
        caption: "Clear, authentic delivery with rhythm-matched cuts.",
      },
      {
        time: "05:50",
        label: "Visual Support",
        caption: "Clean overlays, B-roll pacing, and audio reinforcement.",
      },
      {
        time: "08:15",
        label: "Wrap-Up",
        caption: "Concise closing reflection driving audience engagement.",
      },
    ],
    skillsDemonstrated: [
      "Scripting & Hooks",
      "On-Camera Communication",
      "Video Editing",
      "Audience Engagement",
    ],
  },
];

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
    id: "case-rog-strix-g16",
    title: "ASUS ROG Strix G16 — Tech Review Thumbnail",
    context: "Raw Studio Shot → High-CTR YouTube Packaging",
    focusLabel: "CTR Packaging & Lighting",
    status: "Completed",
    rawImage: "/images/thumb-rog-raw.jpg",
    finalImage: "/images/thumb-rog-final.jpg",
    overlayHeadline: "",
    overlayBadge: "TECH REVIEW",
    notes: [
      "Re-composed from a flat desk unboxing photo into an expressive focal portrait + glowing laptop hero",
      "Added magenta/amber rim lighting, flame energy backdrop, and clean '16-CORE!?' curiosity hook",
      "Bold multi-tier typography ('ASUS ROG STRIX G16: THE BEAST IS REAL!') engineered for mobile CTR",
    ],
  },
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
    id: "reel-DfyZeVZRKDU",
    title: "Featured Instagram Reel #01",
    hook: "High-retention vertical storytelling, scripted hook & pacing from @92vijaykumarvk.",
    platform: "Reels",
    categoryTag: "Instagram Reel",
    status: "Completed",
    duration: "Reel 01",
    accent: "#38BDF8",
    secondary: "#A78BFA",
    thumbnail: "/images/thumb-doc-final.jpg",
    reelUrl: "https://www.instagram.com/reel/DfyZeVZRKDU/",
    instagramId: "DfyZeVZRKDU",
    beats: ["Hook", "Story Beat", "Pacing", "Takeaway"],
  },
  {
    id: "reel-DgX6ve5BHG_",
    title: "Featured Instagram Reel #02",
    hook: "Visual storytelling, rhythm-synced edits & audience engagement cut.",
    platform: "Reels",
    categoryTag: "Instagram Reel",
    status: "Completed",
    duration: "Reel 02",
    accent: "#38BDF8",
    secondary: "#34D399",
    thumbnail: "/images/thumb-setup-final.jpg",
    reelUrl: "https://www.instagram.com/reel/DgX6ve5BHG_/",
    instagramId: "DgX6ve5BHG_",
    beats: ["Opener", "Visual Cut", "Sound Sync", "Finish"],
  },
  {
    id: "reel-Da-CGJ9vAgr",
    title: "Featured Instagram Reel #03",
    hook: "Campus media & creator storytelling crafted for Instagram Reels.",
    platform: "Reels",
    categoryTag: "Instagram Reel",
    status: "Completed",
    duration: "Reel 03",
    accent: "#A78BFA",
    secondary: "#38BDF8",
    thumbnail: "/images/thumb-motion-final.jpg",
    reelUrl: "https://www.instagram.com/reel/Da-CGJ9vAgr/",
    instagramId: "Da-CGJ9vAgr",
    beats: ["Hook", "Narrative", "Transitions", "CTA"],
  },
];

export const CREATOR_PHOTOS: CreatorMomentPhoto[] = [
  {
    id: "photo-grit-award",
    src: "/images/creator/moment-grit-award.jpg",
    title: "GRIT Awards 2026 Stage",
    tag: "GRIT Content Creator Award",
    caption: "Receiving the GRIT Content Creator Award on stage for consistent storytelling and digital creation.",
    objectPosition: "50% 20%",
  },
  {
    id: "photo-awards-trophy",
    src: "/images/creator/moment-awards-trophy.jpg",
    title: "Media Club Trophy & Certificates",
    tag: "Awards & Recognition",
    caption: "Content Creator Award, Outstanding Excellence Award, and Strategic Leadership Award from NIAT Media Club.",
    objectPosition: "50% 50%",
  },
  {
    id: "photo-creator-fest",
    src: "/images/creator/moment-creator-fest.jpg",
    title: "NIAT Student Creator Fest",
    tag: "Hyderabad Creator Workshop",
    caption: "Selected for the 3-day NIAT Student Creator Fest workshop in Hyderabad.",
    objectPosition: "50% 18%",
  },
  {
    id: "photo-gimbal-shoot",
    src: "/images/creator/moment-gimbal-shoot.jpg",
    title: "Campus Event Live Filming",
    tag: "NIAT Mangalore Media Club",
    caption: "Shooting live campus event coverage and promotional reels on gimbal as Media Club President.",
    objectPosition: "50% 18%",
  },
  {
    id: "photo-genai-finalist",
    src: "/images/creator/moment-genai-finalist.jpg",
    title: "S-VYASA Gen AI Challenge Finalist",
    tag: "Finalist Recognition",
    caption: "Representing NIAT Mangalore at India's Largest Gen AI Challenge as a Finalist.",
    objectPosition: "50% 20%",
  },
  {
    id: "photo-ai-summit",
    src: "/images/creator/moment-ai-summit.jpg",
    title: "AI Impact Summit",
    tag: "Tech & Creator Event",
    caption: "Capturing moments at the AI Impact Summit alongside fellow builders and speakers.",
    objectPosition: "50% 22%",
  },
  {
    id: "photo-creators-lab",
    src: "/images/creator/moment-creators-lab.jpg",
    title: "Creator's Lab Cohort",
    tag: "Community & Strategy",
    caption: "With the Creator's Lab cohort celebrating storytelling, personal branding, and content profiles.",
    objectPosition: "50% 24%",
  },
  {
    id: "photo-community-session",
    src: "/images/creator/moment-community-session.jpg",
    title: "Content & Communication Session",
    tag: "Creator Meetup",
    caption: "Interactive creator discussion on storytelling, camera confidence, and content communication.",
    objectPosition: "50% 22%",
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
    id: "niat-media-president",
    organization: "NIAT Mangalore Media Club",
    role: "Media Club President",
    year: "2026 — Present",
    highlight: "Content Creation · Communication · Profile Building",
    responsibilities: [
      "Serve as President of the NIAT Mangalore campus Media Club, leading student creators, editors, and event production.",
      "Cover and conduct hands-on campus events on content creation, communication in content creation, and visual storytelling.",
      "Mentor and help students build their personal content profiles from ideation and scripting to confident on-camera delivery.",
    ],
  },
  {
    id: "niat-social-strategist",
    organization: "NIAT Mangalore Media Page",
    role: "Social Media Marketing & Strategist",
    year: "2026 — Present",
    highlight: "~1.5 Lakh reach in 7 days",
    responsibilities: [
      "Handle the official NIAT Mangalore media page—planning campaigns, scripting promotional reels, and managing publishing cadence.",
      "Align campus events, student stories, and high-retention short-form formats—achieving ~1.5 lakh social media reach in seven days.",
    ],
  },
  {
    id: "aws-student-builder-media",
    organization: "AWS Student Builder Group · NIAT Mangalore",
    role: "Campus Media & Page Strategist",
    year: "2026 — Present",
    highlight: "Tech Community Storytelling",
    responsibilities: [
      "Handle the social media page for our campus AWS Student Builder Group, translating technical sessions into engaging visual content.",
      "Produce event announcements, speaker spotlights, recap reels, and community creatives that boost student participation.",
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
      "Campus creator showcase designed to spark hands-on short-form storytelling, communication, and student content profiles.",
    activities: [
      "Planned the 'A Day in a Life' 15–30 second Reels challenge format",
      "Coordinated a cinematic photography contest & live event execution",
      "Helped participants structure hooks, storytelling, and content profiles",
    ],
  },
  {
    id: "frame-fest",
    name: "Frame Fest & Content Workshops",
    date: "2026",
    venue: "NIAT Mangalore Campus",
    summary:
      "Campus media festival and recurring sessions covering content creation, communication in content creation, and creator profile building.",
    activities: [
      "Conducted practical sessions on storytelling, scripting, and on-camera communication",
      "Guided students in building consistent Instagram & YouTube content profiles",
      "Coordinated filmmaking tracks, live coverage, and promotional reels",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "grit-2026",
    title: "GRIT Content Creator Award",
    category: "Content Creation · GRIT 2026",
    year: "2026",
    detail:
      "Awarded for consistency, authentic storytelling, and sustained growth across travel films, campus vlogs, and short-form content.",
    world: "creator",
  },
  {
    id: "outreach-excellence",
    title: "Outreach Excellence Award",
    category: "Outreach & Social Strategy",
    year: "2026",
    detail:
      "Recognized for high-impact campus outreach, social media marketing campaigns, and community growth across NIAT Mangalore.",
    world: "hybrid",
  },
  {
    id: "strategic-leadership-award",
    title: "Strategic Leadership Award",
    category: "NIAT Mangalore Media Club",
    year: "2026",
    detail:
      "Awarded by the Media Club for strategic vision, leading campus media initiatives, mentoring student creators, and scaling club impact.",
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
    id: "digital-engagement",
    title: "Digital Engagement Award",
    category: "Digital Media",
    year: "2026",
    detail:
      "Recognized for driving digital audience engagement (~1.5L 7-day reach) and media contributions.",
    world: "creator",
  },
  {
    id: "event-organiser-award",
    title: "Event Organiser Award",
    category: "Leadership & Execution",
    year: "2026",
    detail:
      "Recognized for planning and executing flagship student content creation and media events.",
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
    title: "Media Club President & Strategy",
    subtitle: "NIAT Mangalore Media Club · AWS Student Builder Group",
    description:
      "Appointed Media Club President and social media strategist—handling NIAT Mangalore Media & AWS Student Builder Group pages, hosting content & communication events, and winning GRIT Content Creator, Outreach Excellence & Strategic Leadership awards.",
    highlights: ["Media Club President", "GRIT · Outreach · Leadership", "~1.5L 7-Day Reach"],
  },
  {
    year: "NOW & NEXT",
    world: "hybrid",
    title: "AI Video Making & Editing Workflow",
    subtitle: "Storytelling · Scripting · Remotion · AI Automation",
    description:
      "Building a complete end-to-end AI video making and editing workflow—connecting scripting, thumbnail packaging, Premiere/After Effects pacing, and programmatic Remotion pipelines.",
    highlights: ["Complete AI Workflow", "Remotion + React", "Build × Create"],
  },
];
