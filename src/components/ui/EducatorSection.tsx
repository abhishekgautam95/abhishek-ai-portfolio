"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

export function EducatorSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = PROFILE.miniLabSteps[activeStepIndex];

  return (
    <section
      id="educator"
      aria-labelledby="educator-heading"
      className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Builder + Educator Story & Technical Stack */}
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-300/90">
            Builder &amp; Educator
          </p>
          <h2
            id="educator-heading"
            className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
          >
            Ship the system.{" "}
            <span className="text-slate-400">Teach the intuition.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            The best way to master autonomous AI and distributed systems is to build them
            from scratch and explain every tradeoff simply. Alongside shipping LLM agents
            and Solana applications, I design learning workflows, mentorship tools, and
            hands-on sessions that help developers move beyond copy-paste tutorials.
          </p>

          {/* 3 Educator Pillars */}
          <div className="mt-8 space-y-3.5">
            {PROFILE.educatorPillars.map((pillar, idx) => {
              const Icon = idx === 0 ? Cpu : idx === 1 ? Code2 : GraduationCap;
              return (
                <article
                  key={pillar.title}
                  className="glass-panel rounded-2xl p-5 transition-colors hover:border-white/15"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4 text-amber-300" />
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
                            className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive Agentic Teaching Mini-Lab + Stack & Education */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          {/* Interactive Mini-Lab */}
          <div className="glass-panel overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
                <Terminal className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span>Interactive Mini-Lab: How I Design AI Mentors</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                {currentStep.phase}
              </span>
            </div>

            {/* Step switcher */}
            <div
              role="tablist"
              aria-label="Agentic teaching loop steps"
              className="grid grid-cols-3 border-b border-white/[0.07] bg-black/20 p-1.5 gap-1.5"
            >
              {PROFILE.miniLabSteps.map((step, index) => {
                const isActive = index === activeStepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepIndex(index)}
                    className={`rounded-lg px-3 py-2 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isActive
                        ? "bg-amber-400/15 text-amber-200 border border-amber-400/35"
                        : "border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
                    }`}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>

            {/* Active step detail */}
            <div className="p-5 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <p className="text-sm leading-relaxed text-slate-300">
                    {currentStep.summary}
                  </p>

                  <div className="rounded-xl border border-white/[0.06] bg-black/35 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                      {currentStep.inputLabel}
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-200">
                      {currentStep.sampleInput}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                      Reasoning Trace
                    </p>
                    <ul className="space-y-1.5">
                      {currentStep.thoughtTrace.map((trace) => (
                        <li
                          key={trace}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300/85"
                            aria-hidden="true"
                          />
                          <span>{trace}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-3.5 text-xs leading-relaxed text-amber-100/90">
                    {currentStep.outputPreview}
                  </div>

                  <pre className="overflow-x-auto rounded-xl border border-white/[0.06] bg-[#03050a] p-4 font-mono text-[11px] leading-relaxed text-slate-300">
                    <code>{currentStep.codeSnippet}</code>
                  </pre>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Skills & Education Compact Card */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.07] pb-4">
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
                        className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 text-[11px] text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 border-t border-white/[0.07] pt-3.5 font-mono text-[11px] text-slate-400">
              {PROFILE.education.institution} · Languages:{" "}
              {PROFILE.spokenLanguages.join(", ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
