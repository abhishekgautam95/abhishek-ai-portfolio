"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2, Star } from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_MAP,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/profile";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  dataSource?: "github" | "static";
  repoCount?: number | null;
}

const UPDATED_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatUpdatedDate(iso?: string): string | null {
  if (!iso) return null;
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) return null;
  return UPDATED_FORMATTER.format(parsed);
}

function matchesCategory(
  project: ProjectItem,
  category: ProjectCategory
): boolean {
  if (category === "all") return true;
  return (
    project.category === category ||
    Boolean(project.secondaryCategories?.includes(category))
  );
}

export function ProjectsSection({
  projects,
  activeCategory,
  onSelectCategory,
  dataSource = "static",
  repoCount = null,
}: ProjectsSectionProps) {
  const filteredProjects = projects.filter((project) =>
    matchesCategory(project, activeCategory)
  );

  const currentMeta = CATEGORY_MAP[activeCategory];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Header row */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
              Selected Work
            </p>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                dataSource === "github"
                  ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
                  : "border-white/10 bg-white/[0.03] text-slate-400"
              }`}
              title={
                dataSource === "github"
                  ? "Synced live from GitHub API (cached 1h)"
                  : "Showing curated snapshot (GitHub API unavailable)"
              }
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  dataSource === "github" ? "bg-emerald-400" : "bg-slate-500"
                }`}
                aria-hidden="true"
              />
              {dataSource === "github"
                ? `Live GitHub Sync${repoCount ? ` · ${repoCount} repos` : ""}`
                : "Curated Snapshot"}
            </span>
          </div>
          <h2
            id="projects-heading"
            className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
          >
            Systems I&apos;ve Built
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {currentMeta.description}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.1] bg-[#070a12]/80 p-1.5 backdrop-blur-md shadow-lg shadow-black/30"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const count = projects.filter((p) =>
              matchesCategory(p, category.id)
            ).length;

            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category.id)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive ? "text-slate-950" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectTab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: category.accentHex }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{category.shortLabel}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-slate-950/70" : "text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <motion.div
        layout
        className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const meta = CATEGORY_MAP[project.category];
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col rounded-2xl border border-white/[0.09] bg-[#070a12]/80 p-6 backdrop-blur-md transition-colors hover:border-white/[0.19] hover:bg-[#090d18]/90 shadow-lg shadow-black/25"
              >
                {/* Card top bar */}
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${meta.pillClass}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                      aria-hidden="true"
                    />
                    {meta.shortLabel}
                  </span>

                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    {typeof project.stars === "number" && (
                      <span
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400"
                        title="GitHub stars"
                      >
                        <Star className="h-3 w-3 text-amber-400/80" aria-hidden="true" />
                        {project.stars}
                      </span>
                    )}
                    {project.language && (
                      <span className="font-mono text-[11px] text-slate-500">
                        {project.language}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title & description */}
                <div className="mt-5 flex-1">
                  <h3 className="text-lg font-semibold tracking-tight text-white group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <ul
                  aria-label={`${project.title} technologies`}
                  className="mt-5 flex flex-wrap gap-1.5"
                >
                  {project.tags.slice(0, 4).map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                  >
                    <FolderGit2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Source Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  {project.homepageUrl ? (
                    <a
                      href={project.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {formatUpdatedDate(project.updatedAt) ?? project.status ?? "Active"}
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="glass-panel mt-10 rounded-2xl p-10 text-center">
          <p className="text-sm text-slate-400">
            No projects match this filter yet.
          </p>
        </div>
      )}
    </section>
  );
}
