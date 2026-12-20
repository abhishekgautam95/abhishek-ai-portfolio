"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Box, FileText, Layers, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticHover } from "@/components/ui/InteractiveMotion";

interface NavbarProps {
  is3DMode: boolean;
  onToggle3D: () => void;
  reducedMotion: boolean;
}

const NAV_LINKS = [
  {
    href: "#projects",
    id: "projects",
    label: "Projects",
    accent: "#14f195",
    glowColor: "rgba(20, 241, 149, 0.55)",
    tintBg: "rgba(20, 241, 149, 0.12)",
  },
  {
    href: "#educator",
    id: "educator",
    label: "Builder & Educator",
    accent: "#9945ff",
    glowColor: "rgba(153, 69, 255, 0.58)",
    tintBg: "rgba(153, 69, 255, 0.14)",
  },
  {
    href: "#contact",
    id: "contact",
    label: "Contact",
    accent: "#00d1ff",
    glowColor: "rgba(0, 209, 255, 0.55)",
    tintBg: "rgba(0, 209, 255, 0.12)",
  },
];

export function Navbar({ is3DMode, onToggle3D, reducedMotion }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        } else if (window.scrollY < 240) {
          setActiveSection(null);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-black/75 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand mark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195] rounded-md"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-gradient-to-br from-[#9945ff]/25 via-black to-[#14f195]/20 font-mono text-xs text-white transition-all group-hover:border-[#14f195]/60"
            aria-hidden="true"
          >
            AG
          </span>
          <span className="hidden sm:inline-block">{PROFILE.name}</span>
          <span className="hidden lg:inline-block font-mono text-xs font-normal text-slate-400">
            {PROFILE.handle}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-2.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <MagneticHover
                key={link.href}
                strength={12}
                shimmer
                glowColor={link.glowColor}
                className="rounded-full"
              >
                <a
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive
                      ? "border-white/25 text-white"
                      : "border-white/[0.08] bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {/* Active section sliding pill backdrop */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{
                        background: `linear-gradient(135deg, ${link.tintBg}, rgba(255, 255, 255, 0.04))`,
                        boxShadow: `inset 0 0 14px ${link.tintBg}`,
                      }}
                    />
                  )}

                  {/* Hover accent gradient wash */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle at 50% 100%, ${link.tintBg}, transparent 75%)`,
                    }}
                  />

                  {/* Status dot with pulsing halo ring on hover / active */}
                  <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                    {!reducedMotion && (
                      <span
                        className={`absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:animate-ping group-hover:opacity-75 ${
                          isActive ? "animate-ping opacity-60" : ""
                        }`}
                        style={{ backgroundColor: link.accent }}
                      />
                    )}
                    <span
                      className="relative h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{
                        backgroundColor: link.accent,
                        boxShadow: `0 0 10px ${link.accent}`,
                      }}
                    />
                  </span>

                  {/* Label with subtle neon text glow on hover */}
                  <span
                    className="relative transition-all duration-300 group-hover:tracking-[0.01em]"
                    style={{
                      textShadow: isActive ? `0 0 12px ${link.glowColor}` : undefined,
                    }}
                  >
                    {link.label}
                  </span>

                  {/* Bottom neon laser underline */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 left-1/2 h-[1.5px] w-3/5 -translate-x-1/2 rounded-full transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                    style={{
                      background: `linear-gradient(90deg, transparent, ${link.accent}, transparent)`,
                      boxShadow: `0 0 8px ${link.accent}`,
                    }}
                  />
                </a>
              </MagneticHover>
            );
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          {/* 3D / 2D Mode Toggle */}
          <MagneticHover
            strength={8}
            shimmer
            glowColor={
              is3DMode
                ? "rgba(20, 241, 149, 0.45)"
                : "rgba(0, 209, 255, 0.35)"
            }
            className="rounded-full"
          >
            <button
              type="button"
              onClick={onToggle3D}
              aria-pressed={is3DMode}
              title={
                reducedMotion
                  ? "Reduced motion detected — click to toggle 3D background"
                  : is3DMode
                    ? "Switch to lightweight 2D mode"
                    : "Enable interactive 3D background"
              }
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                is3DMode
                  ? "border-[var(--accent)]/40 bg-[var(--accent)]/10 text-slate-100"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200"
              }`}
            >
              {is3DMode ? (
                <Box className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              ) : (
                <Layers className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              )}
              <span>{is3DMode ? "3D Mode" : "2D Mode"}</span>
            </button>
          </MagneticHover>

          {/* Resume link */}
          <MagneticHover
            strength={8}
            shimmer
            glowColor="rgba(153, 69, 255, 0.45)"
            className="hidden sm:inline-flex rounded-full"
          >
            <a
              href={PROFILE.socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </MagneticHover>

          {/* Mobile menu button */}
          <MagneticHover
            strength={6}
            glowColor="rgba(0, 209, 255, 0.4)"
            className="inline-flex md:hidden rounded-lg"
          >
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </MagneticHover>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/[0.08] bg-black/95 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <MagneticHover
                    key={link.href}
                    strength={8}
                    shimmer
                    glowColor={link.glowColor}
                    className="w-full rounded-lg"
                    contentClassName="relative z-[1] flex w-full"
                  >
                    <a
                      href={link.href}
                      onClick={() => {
                        setActiveSection(link.id);
                        setMobileOpen(false);
                      }}
                      className={`group relative flex w-full items-center gap-2.5 overflow-hidden rounded-lg border px-3 py-2.5 text-sm transition-all duration-300 ${
                        isActive
                          ? "border-white/20 text-white"
                          : "border-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white"
                      }`}
                      style={{
                        background: isActive ? link.tintBg : undefined,
                      }}
                    >
                      <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                        {!reducedMotion && (
                          <span
                            className={`absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:animate-ping group-hover:opacity-75 ${
                              isActive ? "animate-ping opacity-60" : ""
                            }`}
                            style={{ backgroundColor: link.accent }}
                          />
                        )}
                        <span
                          className="relative h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                          style={{
                            backgroundColor: link.accent,
                            boxShadow: `0 0 10px ${link.accent}`,
                          }}
                        />
                      </span>
                      <span>{link.label}</span>
                    </a>
                  </MagneticHover>
                );
              })}
              <a
                href={PROFILE.socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm font-medium text-slate-200"
              >
                <FileText className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
