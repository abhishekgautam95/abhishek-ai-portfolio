"use client";

import { useEffect, useState, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Cpu,
  GitBranch,
  Mail,
  Sparkles,
  Zap,
} from "lucide-react";
import { CATEGORIES, PROFILE, type ProjectCategory } from "@/data/profile";
import { MagneticHover, SpotlightCard } from "@/components/ui/InteractiveMotion";

interface HeroProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  is3DMode: boolean;
  repoCount?: number | null;
  customAiLogoSrc?: string | null;
  onOpenChat?: () => void;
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

function SolanaBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="solanaGrad" x1="2" y1="4" x2="22" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9945FF" />
          <stop offset="52%" stopColor="#00D1FF" />
          <stop offset="100%" stopColor="#14F195" />
        </linearGradient>
      </defs>
      <path d="M5.6 16.4a.6.6 0 0 1 .42-.18h13.55c.36 0 .54.44.28.7l-2.3 2.3a.6.6 0 0 1-.42.18H3.58a.4.4 0 0 1-.28-.68l2.3-2.32Z" fill="url(#solanaGrad)" />
      <path d="M5.6 4.78A.6.6 0 0 1 6.02 4.6h13.55c.36 0 .54.44.28.68l-2.3 2.32a.6.6 0 0 1-.42.18H3.58a.4.4 0 0 1-.28-.68l2.3-2.32Z" fill="url(#solanaGrad)" />
      <path d="M17.55 10.55a.6.6 0 0 0-.42-.17H3.58a.4.4 0 0 0-.28.68l2.3 2.32c.11.11.26.17.42.17h13.55a.4.4 0 0 0 .28-.68l-2.3-2.32Z" fill="url(#solanaGrad)" />
    </svg>
  );
}

function RustBadgeIcon() {
  const prefersReduced = useReducedMotion();

  return (
    <span className="relative flex h-6 w-6 items-center justify-center" aria-hidden="true">
      {/* Spinning outer gear SVG rotated via HTML box center (immune to SVG transformOrigin bugs) */}
      <motion.svg
        viewBox="0 0 24 24"
        className="absolute inset-0 h-full w-full"
        fill="none"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={
          prefersReduced
            ? undefined
            : { duration: 9, repeat: Infinity, ease: "linear" }
        }
      >
        <circle cx="12" cy="12" r="7.4" stroke="#F97316" strokeWidth="1.85" />
        <path
          d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M19.2 4.8l-1.7 1.7M6.5 17.5l-1.7 1.7"
          stroke="#F97316"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </motion.svg>
      {/* Upright centered R */}
      <span className="relative z-10 font-mono text-[10px] font-extrabold leading-none text-[#FDBA74]">
        R
      </span>
    </span>
  );
}

function PythonBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M11.9 3c-4.2 0-3.9 1.82-3.9 1.82v2.1h4v.65H6.4S3.5 7.24 3.5 11.45c0 4.21 2.53 4.06 2.53 4.06h1.51v-1.95s-.08-2.53 2.49-2.53h4.29s2.41.04 2.41-2.33V5.22S17.1 3 11.9 3Zm-2.38 1.29a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
        fill="#00D1FF"
      />
      <path
        d="M12.1 21c4.2 0 3.9-1.82 3.9-1.82v-2.1h-4v-.65h5.6s2.9.33 2.9-3.88c0-4.21-2.53-4.06-2.53-4.06h-1.51v1.95s.08 2.53-2.49 2.53H9.68s-2.41-.04-2.41 2.33v3.48S6.9 21 12.1 21Zm2.38-1.29a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
        fill="#FACC15"
      />
    </svg>
  );
}

interface FloatingBadgeProps {
  label: string;
  className: string;
  borderColor: string;
  glowColor: string;
  delay: number;
  children: ReactNode;
}

function FloatingCornerBadge({
  label,
  className,
  borderColor,
  glowColor,
  delay,
  children,
}: FloatingBadgeProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={
        prefersReduced
          ? { opacity: 1, scale: 1 }
          : {
              opacity: 1,
              scale: [1, 1.06, 1],
              y: [0, -8, 0],
              rotate: [-4, 4, -4],
            }
      }
      transition={
        prefersReduced
          ? { duration: 0.35 }
          : {
              opacity: { duration: 0.45, delay: 0.2 + delay * 0.15 },
              scale: {
                duration: 3.2 + delay * 0.35,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
              },
              y: {
                duration: 2.9 + delay * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
              },
              rotate: {
                duration: 4.1 + delay * 0.35,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
              },
            }
      }
      whileHover={{ scale: 1.18, rotate: 0 }}
      whileTap={{ scale: 0.96 }}
      title={label}
      className={`group/badge absolute z-20 flex h-11 w-11 items-center justify-center rounded-xl border bg-[#06080f]/95 backdrop-blur-md transition-shadow ${className}`}
      style={{
        borderColor,
        boxShadow: `0 0 26px ${glowColor}, 0 8px 22px rgba(0, 0, 0, 0.78)`,
      }}
    >
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-black/95 px-2 py-0.5 font-mono text-[10px] text-slate-200 opacity-0 shadow-lg transition-opacity group-hover/badge:opacity-100"
      >
        {label}
      </span>
    </motion.div>
  );
}

function RustIntroCard({
  customAiLogoSrc,
  onOpenChat,
}: {
  customAiLogoSrc?: string | null;
  onOpenChat?: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[520px] px-4 pt-6 pb-6 sm:px-5 sm:pt-6 sm:pb-6 overflow-visible lg:ml-auto lg:mr-0"
    >
      {/* Top-Left: Solana */}
      <FloatingCornerBadge
        label="Solana"
        className="top-0 left-0 sm:top-0.5 sm:left-0.5"
        borderColor="rgba(153, 69, 255, 0.5)"
        glowColor="rgba(20, 241, 149, 0.25)"
        delay={0}
      >
        <SolanaBadgeIcon />
      </FloatingCornerBadge>

      {/* Top-Right: Interactive abhi.AI Logo Button (opens live Gemini AI chat) */}
      <motion.button
        type="button"
        onClick={onOpenChat}
        initial={{ opacity: 0, scale: 0.88 }}
        animate={
          prefersReduced
            ? { opacity: 1, scale: 1 }
            : {
                opacity: 1,
                scale: [1, 1.045, 1],
                y: [0, -7, 0],
              }
        }
        transition={
          prefersReduced
            ? { duration: 0.35 }
            : {
                opacity: { duration: 0.45, delay: 0.22 },
                scale: {
                  duration: 3.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                },
                y: {
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                },
              }
        }
        whileHover={{ scale: 1.09 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Open abhi.AI assistant"
        title="Ask abhi.AI"
        className="group/abhi absolute top-0 right-0 sm:top-0.5 sm:right-0.5 z-20 inline-flex h-11 items-center gap-2 rounded-xl border border-[#14f195]/60 bg-[#06080f]/95 px-3 font-mono text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-[#00d1ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195]"
        style={{
          boxShadow:
            "0 0 26px rgba(153, 69, 255, 0.3), 0 0 32px rgba(20, 241, 149, 0.26), 0 8px 22px rgba(0, 0, 0, 0.8)",
        }}
      >
        {/* GPU-composited pulsing neon aura behind abhi.AI button */}
        {!prefersReduced && (
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.35, 0.8, 0.35], scale: [0.96, 1.08, 0.96] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -inset-1 -z-10 rounded-xl bg-gradient-to-r from-[#9945ff]/45 via-[#00d1ff]/40 to-[#14f195]/45 blur-md"
          />
        )}
        {customAiLogoSrc && !logoError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={customAiLogoSrc}
            alt=""
            onError={() => setLogoError(true)}
            className="h-5 w-5 rounded-md object-contain"
          />
        ) : (
          <motion.span
            className="inline-flex"
            animate={
              prefersReduced ? undefined : { rotate: [0, 14, -10, 0], scale: [1, 1.15, 1] }
            }
            transition={
              prefersReduced
                ? undefined
                : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <Sparkles
              className="h-4 w-4 text-[#14f195]"
              aria-hidden="true"
            />
          </motion.span>
        )}
        <span className="sol-gradient-text tracking-tight">abhi.AI</span>
      </motion.button>

      {/* Bottom-Left: Rust */}
      <FloatingCornerBadge
        label="Rust"
        className="bottom-0 left-0 sm:bottom-0.5 sm:left-0.5"
        borderColor="rgba(249, 115, 22, 0.5)"
        glowColor="rgba(249, 115, 22, 0.24)"
        delay={1.0}
      >
        <RustBadgeIcon />
      </FloatingCornerBadge>

      {/* Bottom-Right: Python */}
      <FloatingCornerBadge
        label="Python"
        className="bottom-0 right-0 sm:bottom-0.5 sm:right-0.5"
        borderColor="rgba(0, 209, 255, 0.45)"
        glowColor="rgba(250, 204, 21, 0.2)"
        delay={1.5}
      >
        <PythonBadgeIcon />
      </FloatingCornerBadge>

      {/* Balanced card with 1px purple-to-emerald gradient border + Spotlight 3D Tilt */}
      <SpotlightCard
        tilt
        maxTilt={2.5}
        spotlightColor="rgba(0, 209, 255, 0.14)"
        secondaryColor="rgba(153, 69, 255, 0.12)"
        className="w-full rounded-2xl border-0 bg-gradient-to-br from-[#9945ff]/65 via-[#00d1ff]/30 to-[#14f195]/65 p-[1px] shadow-[0_24px_60px_-24px_rgba(153,69,255,0.35),0_12px_36px_-20px_rgba(20,241,149,0.28)]"
      >
        <div className="flex min-h-[448px] w-full flex-col rounded-[15px] bg-[#06080f]/88 backdrop-blur-md">
          {/* Minimal window bar with clean clearance under top corner badges */}
          <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-6 pt-7 pb-3">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
              <span
                className="h-2 w-2 rounded-full bg-[#14f195] shadow-[0_0_10px_#14f195]"
                aria-hidden="true"
              />
              <span>abhishek.rs</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
              rust 2024
            </span>
          </div>

          {/* Syntax-highlighted Rust intro snippet (zero clipping, generous badge clearance) */}
          <div className="flex flex-1 items-start px-6 pt-6 pb-11 sm:px-7">
            <pre className="w-full whitespace-pre font-mono text-[9.5px] leading-[1.64] text-slate-200 min-[400px]:text-[10.5px] sm:text-[12px] xl:text-[12.5px]">
              <code>
                <span className="text-[#c084fc]">struct</span>{" "}
                <span className="text-[#00d1ff]">Builder</span> {"{"}
                {"\n"}
                {"    "}name: &amp;&apos;static{" "}
                <span className="text-[#00d1ff]">str</span>,{"\n"}
                {"    "}base: &amp;&apos;static{" "}
                <span className="text-[#00d1ff]">str</span>,{"\n"}
                {"    "}focus: [&amp;&apos;static{" "}
                <span className="text-[#00d1ff]">str</span>; 2],{"\n"}
                {"    "}stack: [&amp;&apos;static{" "}
                <span className="text-[#00d1ff]">str</span>; 4],{"\n"}
                {"}"}
                {"\n\n"}
                <span className="text-[#c084fc]">fn</span>{" "}
                <span className="text-[#00d1ff]">main</span>() {"{"}
                {"\n"}
                {"    "}
                <span className="text-[#c084fc]">let</span> abhishek ={" "}
                <span className="text-[#00d1ff]">Builder</span> {"{"}
                {"\n"}
                {"        "}name:{" "}
                <span className="text-[#14f195]">&quot;Abhishek Gautam&quot;</span>,
                {"\n"}
                {"        "}base:{" "}
                <span className="text-[#14f195]">&quot;Bengaluru, IN&quot;</span>,
                {"\n"}
                {"        "}focus: [
                <span className="text-[#14f195]">&quot;Agentic AI&quot;</span>,{" "}
                <span className="text-[#14f195]">&quot;Tech Education&quot;</span>
                ],{"\n"}
                {"        "}stack: [
                <span className="text-[#14f195]">&quot;Rust&quot;</span>,{" "}
                <span className="text-[#14f195]">&quot;Solana&quot;</span>,{" "}
                <span className="text-[#14f195]">&quot;Python&quot;</span>,{" "}
                <span className="text-[#14f195]">&quot;LLMs&quot;</span>],{"\n"}
                {"    "}{"}"};{"\n\n"}
                {"    "}abhishek.
                <span className="text-[#00d1ff]">build_and_teach</span>();{" "}
                <span className="text-slate-500">{"// live"}</span>
                {"\n"}
                {"}"}
              </code>
            </pre>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export function Hero({
  activeCategory,
  onSelectCategory,
  is3DMode,
  repoCount = null,
  customAiLogoSrc = null,
  onOpenChat,
}: HeroProps) {
  const handleDomainClick = (cat: ProjectCategory) => {
    const next = activeCategory === cat ? "all" : cat;
    onSelectCategory(next);
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative mx-auto w-full max-w-6xl px-4 pt-14 pb-20 sm:px-6 sm:pt-22 sm:pb-24 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left: Bold Oversized Display Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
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

          <h1
            id="hero-heading"
            className="text-4xl font-semibold tracking-[-0.045em] text-white leading-[1.04] sm:text-5xl lg:text-[4.15rem]"
          >
            Engineering{" "}
            <span className="sol-gradient-text">Autonomous AI</span>
            <span className="block text-white">&amp; On-Chain Systems.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/85 sm:text-lg">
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
                  <MagneticHover
                    key={catId}
                    strength={8}
                    glowColor={`${meta.accentHex}70`}
                    className="rounded-full"
                  >
                    <button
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
                  </MagneticHover>
                );
              })}
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <MagneticHover
              shimmer
              strength={12}
              glowColor="rgba(20, 241, 149, 0.55)"
              className="rounded-full"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9945ff] via-[#00d1ff] to-[#14f195] px-6 py-3 text-sm font-semibold text-black transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-[0_0_32px_rgba(20,241,149,0.28)]"
              >
                <span>Explore Systems</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticHover>

            <MagneticHover
              shimmer
              strength={10}
              glowColor="rgba(153, 69, 255, 0.5)"
              className="rounded-full"
            >
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#06080f]/85 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#14f195]/50 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>
            </MagneticHover>

            <MagneticHover
              shimmer
              strength={10}
              glowColor="rgba(0, 209, 255, 0.45)"
              className="rounded-full"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/50 px-6 py-3 text-sm font-medium text-slate-300 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195]"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Contact</span>
              </a>
            </MagneticHover>
          </div>
        </motion.div>

        {/* Right: Fixed-size Rust Intro Code Card + abhi.AI interactive button */}
        <aside aria-label="Rust developer intro card" className="lg:col-span-6">
          <RustIntroCard
            customAiLogoSrc={customAiLogoSrc}
            onOpenChat={onOpenChat}
          />
        </aside>
      </div>

      {/* Live Telemetry / Impact Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Live engineering telemetry"
        className="mt-14 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <SpotlightCard
          tilt
          maxTilt={4}
          spotlightColor="rgba(20, 241, 149, 0.16)"
          secondaryColor="rgba(153, 69, 255, 0.10)"
          className="p-4 sm:p-5"
        >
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
        </SpotlightCard>

        <SpotlightCard
          tilt
          maxTilt={4}
          spotlightColor="rgba(153, 69, 255, 0.18)"
          secondaryColor="rgba(0, 209, 255, 0.10)"
          className="p-4 sm:p-5"
        >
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
        </SpotlightCard>

        <SpotlightCard
          tilt
          maxTilt={4}
          spotlightColor="rgba(0, 209, 255, 0.18)"
          secondaryColor="rgba(153, 69, 255, 0.10)"
          className="p-4 sm:p-5"
        >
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
        </SpotlightCard>

        <SpotlightCard
          tilt
          maxTilt={4}
          spotlightColor="rgba(20, 241, 149, 0.16)"
          secondaryColor="rgba(0, 209, 255, 0.10)"
          className="p-4 sm:p-5"
        >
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
        </SpotlightCard>
      </motion.div>
    </section>
  );
}
