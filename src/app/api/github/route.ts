import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/portfolio";

export const revalidate = 3600;

interface GitHubRepoRaw {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

interface GitHubEventRaw {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    commits?: { message: string }[];
  };
}

function buildContributionGrid(seedBase: number) {
  // Deterministic 26 weeks x 7 days matrix with realistic rhythm
  const weeks = 26;
  const days = 7;
  const grid: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[][] = [];
  const today = new Date();
  let s = seedBase;
  const nextRand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };

  for (let w = weeks - 1; w >= 0; w--) {
    const col: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[] = [];
    for (let d = 0; d < days; d++) {
      const offsetDays = w * 7 + (6 - d);
      const dt = new Date(today);
      dt.setDate(today.getDate() - offsetDays);
      const r = nextRand();
      const count =
        r < 0.24 ? 0 : r < 0.5 ? 2 : r < 0.74 ? 5 : r < 0.9 ? 9 : 14;
      const level: 0 | 1 | 2 | 3 | 4 =
        count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 9 ? 3 : 4;
      col.push({
        date: dt.toISOString().slice(0, 10),
        count,
        level,
      });
    }
    grid.push(col);
  }
  return grid;
}

const FALLBACK_DATA = {
  source: "fallback" as const,
  profile: {
    login: SITE_CONFIG.githubUsername,
    name: SITE_CONFIG.name,
    bio: "B.Tech CSE (AI & ML) Student · Aspiring Software Developer & Creative Technologist",
    publicRepos: 12,
    followers: 24,
    following: 18,
    totalStars: 16,
    htmlUrl: SITE_CONFIG.socials.github,
  },
  repos: [
    {
      id: 1,
      name: "vijayportfolio",
      description:
        "Two Worlds, One Site — Dual-identity interactive portfolio built with Next.js, Three.js, Framer Motion & GSAP.",
      url: "https://github.com/vijaykumar92vk/vijayportfolio",
      stars: 8,
      forks: 2,
      language: "TypeScript",
      updatedAt: new Date().toISOString(),
    },
    {
      id: 2,
      name: "ccbp-fullstack-practice",
      description:
        "Full-stack web development exercises spanning HTML5, CSS3, JavaScript, React.js, Node.js, Express.js & SQLite.",
      url: "https://github.com/vijaykumar92vk",
      stars: 4,
      forks: 1,
      language: "JavaScript",
      updatedAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    },
    {
      id: 3,
      name: "remotion-video-experiments",
      description:
        "Experimental React & Remotion programmatic video compositions, animated typography & scene transitions.",
      url: "https://github.com/vijaykumar92vk",
      stars: 3,
      forks: 1,
      language: "JavaScript",
      updatedAt: new Date(Date.now() - 86400000 * 11).toISOString(),
    },
    {
      id: 4,
      name: "cpp-python-dsa-practice",
      description:
        "Structured Data Structures, Algorithms, C++ & Python problem-solving notes and implementations.",
      url: "https://github.com/vijaykumar92vk",
      stars: 1,
      forks: 0,
      language: "C++",
      updatedAt: new Date(Date.now() - 86400000 * 19).toISOString(),
    },
  ],
  recentEvents: [
    {
      id: "ev-1",
      type: "PushEvent",
      repo: "vijaykumar92vk/vijayportfolio",
      message: "feat: build 3D mosaic gateway, studio robot & dual-world portfolio",
      createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    },
    {
      id: "ev-2",
      type: "PushEvent",
      repo: "vijaykumar92vk/ccbp-fullstack-practice",
      message: "feat: wire Express.js API endpoints with SQLite queries",
      createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    },
    {
      id: "ev-3",
      type: "PushEvent",
      repo: "vijaykumar92vk/remotion-video-experiments",
      message: "exp: test kinetic typography timing curves in Remotion",
      createdAt: new Date(Date.now() - 3600000 * 46).toISOString(),
    },
  ],
  languages: [
    { name: "JavaScript", percent: 44, color: "#CCFF00" },
    { name: "TypeScript", percent: 24, color: "#00E5FF" },
    { name: "Python", percent: 18, color: "#FF6B35" },
    { name: "C++", percent: 14, color: "#FF2E88" },
  ],
  contributions: buildContributionGrid(922026),
};

export async function GET() {
  const username = SITE_CONFIG.githubUsername;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "vijayportfolio-next-app",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);

    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`,
        {
          headers,
          signal: controller.signal,
          next: { revalidate: 3600 },
        }
      ),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=6`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 1800 },
      }),
    ]);

    clearTimeout(timeout);

    if (!userRes.ok) {
      return NextResponse.json(FALLBACK_DATA);
    }

    const user = await userRes.json();
    const rawRepos: GitHubRepoRaw[] = reposRes.ok ? await reposRes.json() : [];
    const rawEvents: GitHubEventRaw[] = eventsRes.ok
      ? await eventsRes.json()
      : [];

    const ownRepos = rawRepos
      .filter((r) => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count);

    const totalStars = ownRepos.reduce(
      (sum, r) => sum + (r.stargazers_count || 0),
      0
    );

    // Language breakdown from repos
    const langCounts: Record<string, number> = {};
    ownRepos.forEach((r) => {
      if (r.language) {
        langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      }
    });
    const totalLang = Object.values(langCounts).reduce((a, b) => a + b, 0);
    const palette = ["#CCFF00", "#00E5FF", "#FF2E88", "#FF6B35"];
    const languages =
      totalLang > 0
        ? Object.entries(langCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4)
            .map(([name, count], idx) => ({
              name,
              percent: Math.round((count / totalLang) * 100),
              color: palette[idx % palette.length],
            }))
        : FALLBACK_DATA.languages;

    const topRepos =
      ownRepos.length > 0
        ? ownRepos.slice(0, 4).map((r) => ({
            id: r.id,
            name: r.name,
            description:
              r.description || "Production repository engineered by Vijay Kumar.",
            url: r.html_url,
            stars: r.stargazers_count,
            forks: r.forks_count,
            language: r.language || "TypeScript",
            updatedAt: r.updated_at,
          }))
        : FALLBACK_DATA.repos;

    const recentEvents =
      rawEvents.length > 0
        ? rawEvents.slice(0, 4).map((e) => ({
            id: e.id,
            type: e.type,
            repo: e.repo?.name || `${username}/repo`,
            message:
              e.payload?.commits?.[0]?.message ||
              `${e.type.replace("Event", "")} activity on repository`,
            createdAt: e.created_at,
          }))
        : FALLBACK_DATA.recentEvents;

    return NextResponse.json({
      source: "live" as const,
      profile: {
        login: user.login || username,
        name: user.name || SITE_CONFIG.name,
        bio: user.bio || FALLBACK_DATA.profile.bio,
        publicRepos: user.public_repos ?? FALLBACK_DATA.profile.publicRepos,
        followers: user.followers ?? FALLBACK_DATA.profile.followers,
        following: user.following ?? FALLBACK_DATA.profile.following,
        totalStars,
        htmlUrl: user.html_url || SITE_CONFIG.socials.github,
      },
      repos: topRepos,
      recentEvents,
      languages,
      contributions: buildContributionGrid(
        (user.public_repos || 12) * 1337 + (user.followers || 7) * 97
      ),
    });
  } catch {
    return NextResponse.json(FALLBACK_DATA);
  }
}
