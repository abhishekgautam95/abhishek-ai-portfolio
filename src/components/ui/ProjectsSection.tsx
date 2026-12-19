"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Sparkles,
  Star,
} from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_MAP,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/profile";
import { MagneticHover, SpotlightCard } from "@/components/ui/InteractiveMotion";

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

const FLAGSHIP_IDS = ["voxiaai", "guardianx"];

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
  const matching = projects.filter((project) =>
    matchesCategory(project, activeCategory)
  );

  // Place flagship spotlight builds (VoxiaAI, GuardianX) first in "All" Bento view
  const orderedProjects =
    activeCategory === "all"
      ? [...matching].sort((a, b) => {
          const aFlag = FLAGSHIP_IDS.indexOf(a.id);
          const bFlag = FLAGSHIP_IDS.indexOf(b.id);
          if (aFlag !== -1 && bFlag !== -1) return aFlag - bFlag;
          if (aFlag !== -1) return -1;
          if (bFlag !== -1) return 1;
          return 0;
        })
      : matching;

  const currentMeta = CATEGORY_MAP[activeCategory];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Header row */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#14f195]">
              Selected Work
            </p>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                dataSource === "github"
                  ? "border-[#14f195]/30 bg-[#14f195]/10 text-[#8ffad0]"
                  : "border-white/12 bg-white/[0.04] text-slate-400"
              }`}
              title={
                dataSource === "github"
                  ? "Synced live from GitHub API (cached 1h)"
                  : "Showing curated snapshot (GitHub API unavailable)"
              }
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  dataSource === "github" ? "bg-[#14f195]" : "bg-slate-500"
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
            className="mt-2.5 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl lg:text-[2.65rem]"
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
          className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.11] bg-[#06080f]/85 p-1.5 backdrop-blur-md shadow-xl shadow-black/40"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const count = projects.filter((p) =>
              matchesCategory(p, category.id)
            ).length;

            return (
              <MagneticHover
                key={category.id}
                strength={6}
                glowColor={`${category.accentHex}55`}
                className="rounded-xl"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195] ${
                    isActive ? "text-black" : "text-slate-400 hover:text-white"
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
                        isActive ? "text-black/70" : "text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              </MagneticHover>
            );
          })}
        </div>
      </motion.div>

      {/* Asymmetric Bento Grid (6-col desktop rhythm: top 2 spotlight cards span 3 cols, rest span 2 cols) */}
      <motion.div
        layout
        className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6"
      >
        <AnimatePresence mode="popLayout">
          {orderedProjects.map((project, index) => {
            const meta = CATEGORY_MAP[project.category];
            const isFlagship =
              activeCategory === "all" && index < 2 && FLAGSHIP_IDS.includes(project.id);
            const spanClass =
              isFlagship || (activeCategory !== "all" && orderedProjects.length <= 2)
                ? "lg:col-span-3"
                : orderedProjects.length === 4 && activeCategory !== "all"
                  ? "lg:col-span-3"
                  : "lg:col-span-2";

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={spanClass}
              >
                <SpotlightCard
                  tilt
                  maxTilt={3}
                  spotlightColor={`${meta.accentHex}29`}
                  secondaryColor={`${meta.secondaryHex}1c`}
                  className={`group h-full ${isFlagship ? "p-7 sm:p-8" : "p-6"}`}
                  contentClassName="relative z-[2] flex h-full flex-col"
                >
                  {/* Flagship subtle neon corner glow */}
                  {isFlagship && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
                      style={{
                        background:
                          project.id === "voxiaai"
                            ? "radial-gradient(circle, #00d1ff, #9945ff)"
                            : "radial-gradient(circle, #14f195, #9945ff)",
                      }}
                    />
                  )}

                  {/* Card top bar */}
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${meta.pillClass}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                          aria-hidden="true"
                        />
                        {meta.shortLabel}
                      </span>

                      {isFlagship && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                          <Sparkles
                            className="h-2.5 w-2.5 text-[#14f195]"
                            aria-hidden="true"
                          />
                          Flagship
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      {typeof project.stars === "number" && (
                        <span
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300"
                          title="GitHub stars"
                        >
                          <Star className="h-3 w-3 text-[#14f195]" aria-hidden="true" />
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
                  <div className="relative mt-5 flex-1">
                    <h3
                      className={`font-semibold tracking-tight text-white transition-colors group-hover:text-[#14f195] ${
                        isFlagship ? "text-2xl sm:text-[1.65rem]" : "text-lg"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-slate-400">
                      {project.tagline}
                    </p>
                    <p
                      className={`mt-3.5 leading-relaxed text-slate-300/80 ${
                        isFlagship ? "text-sm sm:text-[0.95rem] max-w-xl" : "text-sm"
                      }`}
                    >
                      {project.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <ul
                    aria-label={`${project.title} technologies`}
                    className="relative mt-5 flex flex-wrap gap-1.5"
                  >
                    {project.tags.slice(0, 4).map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs">
                    <MagneticHover
                      strength={6}
                      glowColor="rgba(20, 241, 149, 0.45)"
                      className="rounded-lg"
                    >
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-medium text-slate-100 transition-colors hover:text-[#14f195] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>Source Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </MagneticHover>

                    {project.homepageUrl ? (
                      <MagneticHover
                        strength={6}
                        glowColor="rgba(0, 209, 255, 0.45)"
                        className="rounded-lg"
                      >
                        <a
                          href={project.homepageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-medium text-slate-200 transition-colors hover:text-[#00d1ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00d1ff]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#14f195] shadow-[0_0_8px_#14f195]"
                            aria-hidden="true"
                          />
                          <span>Live Demo</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </MagneticHover>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {formatUpdatedDate(project.updatedAt) ?? project.status ?? "Active"}
                      </span>
                    )}
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {orderedProjects.length === 0 && (
        <SpotlightCard tilt={false} className="mt-10 p-10 text-center">
          <p className="text-sm text-slate-400">
            No projects match this filter yet.
          </p>
        </SpotlightCard>
      )}
    </section>
  );
}
