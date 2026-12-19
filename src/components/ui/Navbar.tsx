"use client";

import { useState } from "react";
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
  { href: "#projects", label: "Projects" },
  { href: "#educator", label: "Builder & Educator" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ is3DMode, onToggle3D, reducedMotion }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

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
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-400 transition-colors hover:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              {link.label}
            </a>
          ))}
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
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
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
