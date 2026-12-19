"use client";

import { useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Cpu,
  GitBranch,
  Mail,
  Zap,
} from "lucide-react";
import { CATEGORIES, PROFILE, type ProjectCategory } from "@/data/profile";

interface HeroProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  is3DMode: boolean;
  repoCount?: number | null;
}

const DOMAIN_PILLS: ProjectCategory[] = ["ai", "web3", "education", "fullstack"];

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => setDisplay(target));
      return () => window.cancelAnimationFrame(id);
    }

    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [target, prefersReduced]);

  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function Hero({
  activeCategory,
  onSelectCategory,
  is3DMode,
  repoCount = null,
}: HeroProps) {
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
      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Status badge */}
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#06080f]/80 px-4 py-1.5 text-xs text-slate-200 backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full transition-colors duration-500"
                style={{ backgroundColor: "var(--accent)" }}
              />
            </span>
            <span>{PROFILE.availability}</span>
            <span className="hidden sm:inline text-white/20">·</span>
            <span className="hidden sm:inline font-mono text-[11px] text-slate-400">
              Bengaluru, IN
            </span>
          </div>

          {/* Bold oversized Solana-inspired display headline */}
          <h1
            id="hero-heading"
            className="text-5xl font-semibold tracking-[-0.045em] text-white leading-[1.03] sm:text-6xl lg:text-[4.65rem]"
          >
            Engineering{" "}
            <span className="sol-gradient-text">Autonomous AI</span>
            <span className="block text-white">
              &amp; On-Chain Systems.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300/85 sm:text-lg lg:text-[1.15rem]">
            I&apos;m <strong className="font-semibold text-white">{PROFILE.name}</strong> —{" "}
            {PROFILE.tagline}
          </p>

          {/* Interactive Domain Pills */}
          <div className="mt-8" role="group" aria-label="Filter focus domain">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
              Active domain {is3DMode ? "· Synced with 3D AI Core" : "· 2D Neon Mode"}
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
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195] ${
                      isActive
                        ? "border-transparent text-black shadow-sm"
                        : "border-white/12 bg-[#06080f]/80 text-slate-200 hover:border-white/30 hover:bg-white/[0.08] backdrop-blur-md"
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: meta.accentHex,
                            boxShadow: `0 0 26px ${meta.accentHex}55`,
                          }
                        : undefined
                    }
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: isActive ? "#000000" : meta.accentHex,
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
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9945ff] via-[#00d1ff] to-[#14f195] px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.03] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-[0_0_32px_rgba(20,241,149,0.28)]"
            >
              <span>Explore Systems</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#06080f]/85 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#14f195]/50 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/50 px-6 py-3 text-sm font-medium text-slate-300 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195]"
            >
              <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Live Telemetry / Impact Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Live engineering telemetry"
        className="mt-14 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="neon-border-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
              GitHub Repos
            </span>
            <GitBranch className="h-3.5 w-3.5 text-[#14f195]" aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {repoCount ? (
              <AnimatedCounter target={repoCount} />
            ) : (
              <AnimatedCounter target={6} suffix="+" />
            )}
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            {repoCount ? "Live synced · @abhishekgautam95" : "Curated portfolio snapshot"}
          </p>
        </div>

        <div className="neon-border-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
              Shipped Systems
            </span>
            <Cpu className="h-3.5 w-3.5 text-[#9945ff]" aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            <AnimatedCounter target={6} suffix="+" />
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            AI Agents, Solana &amp; EdTech
          </p>
        </div>

        <div className="neon-border-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
              Voice AI Latency
            </span>
            <Zap className="h-3.5 w-3.5 text-[#00d1ff]" aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            <AnimatedCounter target={300} prefix="<" suffix="ms" />
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            Streaming pipeline · VoxiaAI
          </p>
        </div>

        <div className="neon-border-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
              Assistant Core
            </span>
            <Activity className="h-3.5 w-3.5 text-[#14f195]" aria-hidden="true" />
          </div>
          <p className="mt-2.5 flex items-center gap-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#14f195] shadow-[0_0_12px_#14f195]" aria-hidden="true" />
            <span>Live</span>
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            Gemini 3.5 Flash-Lite
          </p>
        </div>
      </motion.div>
    </section>
  );
}
