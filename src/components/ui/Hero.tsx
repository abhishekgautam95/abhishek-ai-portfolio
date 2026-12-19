"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail, MapPin, Sparkles } from "lucide-react";
import { CATEGORIES, PROFILE, type ProjectCategory } from "@/data/profile";

interface HeroProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  is3DMode: boolean;
}

const DOMAIN_PILLS: ProjectCategory[] = ["ai", "web3", "education", "fullstack"];

export function Hero({ activeCategory, onSelectCategory, is3DMode }: HeroProps) {
  const handleDomainClick = (cat: ProjectCategory) => {
    const next = activeCategory === cat ? "all" : cat;
    onSelectCategory(next);
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative mx-auto w-full max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Primary Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Status badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full transition-colors duration-500"
              style={{
                backgroundColor: "var(--accent)",
                boxShadow: "0 0 12px var(--accent)",
              }}
              aria-hidden="true"
            />
            <span>{PROFILE.availability}</span>
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            Agentic AI Developer
            <span className="block text-slate-400">
              &amp; Tech Educator<span style={{ color: "var(--accent)" }}>.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            I&apos;m <strong className="font-medium text-slate-200">{PROFILE.name}</strong> —{" "}
            {PROFILE.tagline}
          </p>

          {/* Interactive Domain Pills */}
          <div className="mt-7" role="group" aria-label="Filter focus domain">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
              Active domain {is3DMode ? "· Synced with 3D AI Core" : "· 2D Accent Mode"}
            </p>
            <div className="flex flex-wrap gap-2">
              {DOMAIN_PILLS.map((catId) => {
                const meta = CATEGORIES.find((c) => c.id === catId)!;
                const isActive = activeCategory === catId;
                return (
                  <button
                    key={catId}
                    type="button"
                    onClick={() => handleDomainClick(catId)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? "border-transparent text-slate-950 shadow-sm"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06]"
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: meta.accentHex,
                            boxShadow: `0 0 24px ${meta.accentHex}44`,
                          }
                        : undefined
                    }
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: isActive ? "#05070d" : meta.accentHex,
                      }}
                      aria-hidden="true"
                    />
                    {meta.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-slate-950 transition-transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{
                backgroundColor: "var(--accent)",
                boxShadow: "0 0 32px color-mix(in srgb, var(--accent) 28%, transparent)",
              }}
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-white/30 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Minimal Systems Spec Panel (cleanly frames the future 3D Core) */}
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Profile snapshot"
          className="lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-2xl p-6 sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-25 blur-3xl transition-colors duration-500"
              style={{ backgroundColor: "var(--accent)" }}
            />

            <div className="relative flex items-center justify-between border-b border-white/[0.07] pb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                <span>agent.profile</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Bengaluru, IN
              </span>
            </div>

            <dl className="relative mt-5 grid grid-cols-2 gap-4">
              {PROFILE.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-slate-100">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="relative mt-5 rounded-xl border border-white/[0.06] bg-black/30 p-4 font-mono text-xs leading-relaxed text-slate-400">
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>{"// core philosophy"}</span>
                <span style={{ color: "var(--accent)" }}>active</span>
              </div>
              <p className="mt-2 text-slate-300">
                Build systems that reason reliably. Teach them so others can build even further.
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
