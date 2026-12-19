"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticHover, SpotlightCard } from "@/components/ui/InteractiveMotion";

export function EducatorSection() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);

  const timersRef = useRef<number[]>([]);
  const currentTrack = PROFILE.playgroundTracks[activeTrackIndex];

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSelectTrack = (index: number) => {
    clearTimers();
    setActiveTrackIndex(index);
    setVisibleLogs(0);
    setIsRunning(false);
    setHasCompleted(false);
  };

  const handleSimulate = () => {
    clearTimers();
    setVisibleLogs(0);
    setHasCompleted(false);
    setIsRunning(true);

    const total = currentTrack.logs.length;
    currentTrack.logs.forEach((_, idx) => {
      const timerId = window.setTimeout(() => {
        setVisibleLogs(idx + 1);
        if (idx === total - 1) {
          setIsRunning(false);
          setHasCompleted(true);
        }
      }, 280 + idx * 360);
      timersRef.current.push(timerId);
    });
  };

  return (
    <section
      id="educator"
      aria-labelledby="educator-heading"
      className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Builder + Educator Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9945ff]">
            Builder &amp; Educator
          </p>
          <h2
            id="educator-heading"
            className="mt-2.5 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl"
          >
            Ship the system.{" "}
            <span className="sol-gradient-text">Teach the intuition.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            The best way to master autonomous AI and distributed systems is to build them
            from scratch and explain every tradeoff simply. Alongside shipping LLM agents
            and Solana applications, I design learning workflows, mentorship tools, and
            hands-on sessions that help developers move past copy-paste tutorials.
          </p>

          {/* 3 Educator Pillars */}
          <div className="mt-8 space-y-3.5">
            {PROFILE.educatorPillars.map((pillar, idx) => {
              const Icon = idx === 0 ? Cpu : idx === 1 ? Code2 : GraduationCap;
              const accent =
                idx === 0 ? "#00d1ff" : idx === 1 ? "#14f195" : "#9945ff";

              return (
                <SpotlightCard
                  key={pillar.title}
                  tilt
                  maxTilt={3}
                  spotlightColor={`${accent}26`}
                  secondaryColor="rgba(153, 69, 255, 0.12)"
                  className="p-5"
                >
                  <article>
                    <div className="flex items-start gap-3.5">
                      <span
                        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]"
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" style={{ color: accent }} />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {pillar.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {pillar.topics.map((topic) => (
                            <span
                              key={topic}
                              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              );
            })}
          </div>
        </motion.div>

        {/* Right: Interactive "Run My Stack" Developer Playground + Technical Stack */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.56, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 lg:col-span-7"
        >
          {/* Developer Playground */}
          <SpotlightCard tilt={false} className="overflow-hidden">
            {/* Terminal Chrome Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-black/55 px-5 py-3.5">
              <div className="flex items-center gap-2.5 font-mono text-xs text-slate-200">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#14f195]/65" />
                </div>
                <Terminal className="ml-1 h-3.5 w-3.5 text-[#14f195]" aria-hidden="true" />
                <span>Run My Stack</span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                {currentTrack.runtime}
              </span>
            </div>

            {/* 3 Switchable Tabs */}
            <div
              role="tablist"
              aria-label="Developer playground tracks"
              className="grid gap-1.5 border-b border-white/[0.08] bg-black/40 p-2 sm:grid-cols-3"
            >
              {PROFILE.playgroundTracks.map((track, index) => {
                const isActive = index === activeTrackIndex;
                return (
                  <MagneticHover
                    key={track.id}
                    strength={6}
                    glowColor={`${track.accentHex}55`}
                    className="w-full rounded-xl"
                    contentClassName="relative z-[1] flex w-full"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectTrack(index)}
                      className={`relative w-full rounded-xl border px-3 py-2 text-left font-mono text-[11px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195] ${
                        isActive
                          ? "text-white bg-white/[0.06]"
                          : "border-transparent text-slate-400 hover:bg-white/[0.03] hover:text-slate-200"
                      }`}
                      style={
                        isActive
                          ? {
                              borderColor: `${track.accentHex}66`,
                              boxShadow: `inset 0 0 18px ${track.accentHex}16`,
                            }
                          : undefined
                      }
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: track.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{track.label}</span>
                      </span>
                    </button>
                  </MagneticHover>
                );
              })}
            </div>

            {/* Active Track Code + Execution Panel */}
            <div className="p-5 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTrack.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-slate-300 sm:text-sm max-w-md">
                      {currentTrack.summary}
                    </p>

                    <MagneticHover
                      shimmer
                      strength={10}
                      glowColor={`${currentTrack.accentHex}66`}
                      className="shrink-0 rounded-full"
                    >
                      <button
                        type="button"
                        onClick={handleSimulate}
                        disabled={isRunning}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold text-black transition-transform disabled:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        style={{
                          backgroundColor: currentTrack.accentHex,
                          boxShadow: `0 0 24px ${currentTrack.accentHex}38`,
                        }}
                      >
                        {isRunning ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            <span>Running...</span>
                          </>
                        ) : hasCompleted ? (
                          <>
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Re-run Simulation</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                            <span>Simulate Execution</span>
                          </>
                        )}
                      </button>
                    </MagneticHover>
                  </div>

                  {/* Source Snippet */}
                  <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-black">
                    <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2 font-mono text-[10px] text-slate-500">
                      <span>{currentTrack.fileName}</span>
                      <span style={{ color: currentTrack.accentHex }}>
                        interactive trace
                      </span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-slate-200 sm:text-xs">
                      <code>{currentTrack.codeSnippet}</code>
                    </pre>
                  </div>

                  {/* Live Terminal Output */}
                  <div className="rounded-xl border border-white/[0.08] bg-black/90 p-4 font-mono text-[11px]">
                    <div className="mb-2.5 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-slate-500">
                      <span>Execution Log</span>
                      <span>
                        {isRunning
                          ? "streaming"
                          : hasCompleted
                            ? "exit 0"
                            : "ready"}
                      </span>
                    </div>

                    {visibleLogs === 0 && !isRunning && (
                      <p className="text-slate-500">
                        $ Press{" "}
                        <span className="text-slate-300">Simulate Execution</span>{" "}
                        to step through the runtime trace...
                      </p>
                    )}

                    <ul className="space-y-1.5">
                      {currentTrack.logs.slice(0, visibleLogs).map((log) => {
                        const tagColor =
                          log.tone === "success"
                            ? "text-[#14f195]"
                            : log.tone === "accent"
                              ? "text-[#00d1ff]"
                              : log.tone === "warn"
                                ? "text-[#d7b8ff]"
                                : "text-slate-400";

                        return (
                          <motion.li
                            key={`${currentTrack.id}-${log.timeMs}`}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.18 }}
                            className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 leading-relaxed"
                          >
                            <span className="text-slate-600">{log.timeMs}</span>
                            <span className={`font-semibold ${tagColor}`}>
                              [{log.tag}]
                            </span>
                            <span className="text-slate-200">{log.message}</span>
                          </motion.li>
                        );
                      })}
                    </ul>

                    {hasCompleted && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-3.5 flex items-center gap-2 rounded-lg border border-[#14f195]/30 bg-[#14f195]/10 px-3 py-2 text-xs text-[#8ffad0]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#14f195]" aria-hidden="true" />
                        <span>{currentTrack.resultBanner}</span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>

          {/* Skills & Education Compact Card */}
          <SpotlightCard tilt maxTilt={2.5} className="p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.08] pb-4">
              <h3 className="text-sm font-semibold text-white">Technical Stack</h3>
              <span className="font-mono text-[11px] text-slate-400">
                {PROFILE.education.degree} · {PROFILE.education.period}
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {PROFILE.skills.map((group) => (
                <div key={group.label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    {group.label}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 border-t border-white/[0.08] pt-3.5 font-mono text-[11px] text-slate-400">
              {PROFILE.education.institution} · Languages:{" "}
              {PROFILE.spokenLanguages.join(", ")}
            </p>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
