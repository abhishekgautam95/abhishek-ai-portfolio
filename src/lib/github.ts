import { cacheLife } from "next/cache";
import {
  FEATURED_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/profile";

interface GitHubRepo {
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  topics?: string[];
}

export interface PortfolioProjectsResult {
  projects: ProjectItem[];
  dataSource: "github" | "static";
  repoCount: number | null;
}

const GITHUB_USERNAME = "abhishekgautam95";
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

// Curated metadata for notable non-fork repos appended after the 6 pinned projects
const EXTRA_CURATED_REPOS: Record<
  string,
  Pick<ProjectItem, "title" | "tagline" | "description" | "category" | "tags">
> = {
  cryptopay: {
    title: "CryptoPay",
    tagline: "Solana Cross-Chain Payment System",
    description:
      "Cross-chain crypto payment experience with wallet integration, bill payments, and transaction history built for fast Web3 settlement.",
    category: "web3",
    tags: ["Solana", "Cross-Chain", "Payments", "JavaScript"],
  },
  mansathi: {
    title: "ManSathi",
    tagline: "AI Mental Health Companion",
    description:
      "Conversational AI companion focused on accessible mental wellness support with a calm, user-centric web interface.",
    category: "ai",
    tags: ["Conversational AI", "Wellness", "Accessibility", "TypeScript"],
  },
  "solana-devfix-ai-": {
    title: "Solana DevFix AI",
    tagline: "AI Debugging Assistant for Solana",
    description:
      "Developer tool designed to diagnose failing Solana transactions, program errors, and Anchor workflows with guided remediation steps.",
    category: "web3",
    tags: ["Solana", "DevTools", "AI Agents", "TypeScript"],
  },
  eduos: {
    title: "EduOS",
    tagline: "Modular Learning Operating System",
    description:
      "Unified digital workspace crafted to organize curricula, technical notes, and classroom learning workflows.",
    category: "education",
    tags: ["EdTech", "Full Stack", "Curriculum", "TypeScript"],
  },
  "ai-life-os": {
    title: "AI Life OS",
    tagline: "Personal Agentic Productivity Hub",
    description:
      "Full-stack personal operating system combining structured planning, tasks, and AI-assisted daily workflows.",
    category: "fullstack",
    tags: ["Full Stack", "AI Workflows", "Productivity", "TypeScript"],
  },
  devhub: {
    title: "DevHub",
    tagline: "Social Platform for Developers",
    description:
      "Community-driven full-stack platform enabling developers to connect, share progress, and collaborate on projects.",
    category: "fullstack",
    tags: ["Community", "Full Stack", "TypeScript", "Web App"],
  },
};

const MAX_EXTRA_REPOS = 4;

function normalizeHomepage(url: string | null): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed || trimmed.includes("github.com/abhishekgautam95")) {
    return undefined;
  }
  return trimmed.startsWith("http") ? trimmed : `https://${trimmed}`;
}

function shouldUseGitHubDescription(desc: string | null): desc is string {
  if (!desc) return false;
  const cleaned = desc.trim();
  // Prefer curated copy over very short/placeholder descriptions
  return cleaned.length >= 28;
}

function mergeRepoIntoFeatured(
  featured: ProjectItem,
  repo: GitHubRepo
): ProjectItem {
  return {
    ...featured,
    repoUrl: repo.html_url || featured.repoUrl,
    homepageUrl: normalizeHomepage(repo.homepage) ?? featured.homepageUrl,
    language: repo.language || featured.language,
    stars: repo.stargazers_count,
    updatedAt: repo.updated_at,
    description: shouldUseGitHubDescription(repo.description)
      ? repo.description.trim()
      : featured.description,
  };
}

function mapExtraRepo(repo: GitHubRepo): ProjectItem | null {
  const key = repo.name.toLowerCase();
  const curated = EXTRA_CURATED_REPOS[key];
  if (!curated) return null;

  return {
    id: `gh-${key}`,
    repoSlug: repo.name,
    title: curated.title,
    tagline: curated.tagline,
    description: shouldUseGitHubDescription(repo.description)
      ? repo.description.trim()
      : curated.description,
    category: curated.category as Exclude<ProjectCategory, "all">,
    tags: curated.tags,
    featured: false,
    repoUrl: repo.html_url,
    homepageUrl: normalizeHomepage(repo.homepage),
    language: repo.language || undefined,
    stars: repo.stargazers_count,
    updatedAt: repo.updated_at,
    status: "Synced",
  };
}

export async function getPortfolioProjects(): Promise<PortfolioProjectsResult> {
  "use cache";
  cacheLife("hours");

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "abhishek-ai-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(GITHUB_API_URL, {
      headers,
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      return {
        projects: FEATURED_PROJECTS,
        dataSource: "static",
        repoCount: null,
      };
    }

    const raw: unknown = await response.json();
    if (!Array.isArray(raw)) {
      return {
        projects: FEATURED_PROJECTS,
        dataSource: "static",
        repoCount: null,
      };
    }

    const repos = (raw as GitHubRepo[]).filter(
      (repo) =>
        repo &&
        typeof repo.name === "string" &&
        !repo.fork &&
        !repo.archived &&
        repo.name.toLowerCase() !== GITHUB_USERNAME
    );

    const repoByLowerName = new Map<string, GitHubRepo>();
    for (const repo of repos) {
      repoByLowerName.set(repo.name.toLowerCase(), repo);
    }

    // Track consumed slugs so featured repos don't duplicate
    const usedSlugs = new Set<string>();

    const mergedFeatured = FEATURED_PROJECTS.map((item) => {
      const slug = item.repoSlug?.toLowerCase();
      if (!slug) return item;

      // Support exact repo match plus legacy alias fallback for GuardianX
      const match =
        repoByLowerName.get(slug) ??
        (item.id === "guardianx" ? repoByLowerName.get("guardianx") : undefined);

      if (!match) return item;

      usedSlugs.add(match.name.toLowerCase());
      return mergeRepoIntoFeatured(item, match);
    });

    // Append up to 3 notable additional non-fork repos for live portfolio freshness
    const extraProjects: ProjectItem[] = [];
    for (const repo of repos) {
      if (extraProjects.length >= MAX_EXTRA_REPOS) break;
      const lower = repo.name.toLowerCase();
      if (usedSlugs.has(lower)) continue;

      const mapped = mapExtraRepo(repo);
      if (mapped) {
        usedSlugs.add(lower);
        extraProjects.push(mapped);
      }
    }

    return {
      projects: [...mergedFeatured, ...extraProjects],
      dataSource: "github",
      repoCount: repos.length,
    };
  } catch {
    // Graceful fallback when offline, rate-limited, or timed out
    return {
      projects: FEATURED_PROJECTS,
      dataSource: "static",
      repoCount: null,
    };
  }
}
