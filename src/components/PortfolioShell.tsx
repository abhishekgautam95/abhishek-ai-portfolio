"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  CATEGORY_MAP,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/profile";
import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/ui/Hero";
import { ProjectsSection } from "@/components/ui/ProjectsSection";
import { EducatorSection } from "@/components/ui/EducatorSection";
import { Footer } from "@/components/ui/Footer";
import { AIChatWidget } from "@/components/ui/AIChatWidget";

const AgentCanvas = dynamic(
  () =>
    import("@/components/canvas/AgentCanvas").then((mod) => ({
      default: mod.AgentCanvas,
    })),
  { ssr: false }
);

interface PortfolioShellProps {
  projects: ProjectItem[];
  dataSource?: "github" | "static";
  repoCount?: number | null;
  customAiLogoSrc?: string | null;
}

export function PortfolioShell({
  projects,
  dataSource = "static",
  repoCount = null,
  customAiLogoSrc = null,
}: PortfolioShellProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [is3DMode, setIs3DMode] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isAIThinking, setIsAIThinking] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Ref updated via passive scroll listener (0 React re-renders during scroll)
  const gridMorphRef = useRef(0);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Sync user reduced-motion preference cleanly after mount
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = (matches: boolean) => {
      setReducedMotion(matches);
      if (matches) {
        setIs3DMode(false);
      }
    };

    applyPreference(mediaQuery.matches);
    const handler = (event: MediaQueryListEvent) => applyPreference(event.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Sync active domain accent palette to CSS custom properties
  useEffect(() => {
    const meta = CATEGORY_MAP[activeCategory];
    document.documentElement.style.setProperty("--accent", meta.accentHex);
    document.documentElement.style.setProperty(
      "--accent-secondary",
      meta.secondaryHex
    );
  }, [activeCategory]);

  // Smoothly morph particle cloud into geometric grid when scrolling into #educator
  useEffect(() => {
    const updateScrollMorph = () => {
      const educatorEl = document.getElementById("educator");
      if (!educatorEl) {
        gridMorphRef.current = 0;
        return;
      }

      const rect = educatorEl.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      // 0 when educator is well below viewport; smoothly reaches 1 as it centers in view
      const progress = 1 - (rect.top - viewportH * 0.2) / (viewportH * 0.72);
      gridMorphRef.current = Math.min(1, Math.max(0, progress));
    };

    updateScrollMorph();
    window.addEventListener("scroll", updateScrollMorph, { passive: true });
    window.addEventListener("resize", updateScrollMorph, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollMorph);
      window.removeEventListener("resize", updateScrollMorph);
    };
  }, []);

  const show3D = mounted && is3DMode;

  return (
    <MotionConfig reducedMotion="user">
      {/* Layer 0: Pure black canvas + 2D radial glow fallback */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
      >
        <div
          className={`ambient-glow absolute inset-0 transition-opacity duration-700 ${
            show3D ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>

      {/* Layer 1: Procedural 3D Agentic AI Core — cleanly unmounted in 2D / Low-Power Mode */}
      {show3D && (
        <AgentCanvas
          activeCategory={activeCategory}
          gridMorphRef={gridMorphRef}
          isThinking={isAIThinking}
        />
      )}

      {/* Layer 2: Delicate engineering grid overlay */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[2] bg-grid-pattern bg-grid-mask transition-opacity duration-700 ${
          show3D ? "opacity-25" : "opacity-90"
        }`}
      />

      {/* Layer 10: Semantic UI content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          is3DMode={is3DMode}
          onToggle3D={() => setIs3DMode((prev) => !prev)}
          reducedMotion={reducedMotion}
        />

        <main id="main-content" className="flex-1">
          <Hero
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            is3DMode={is3DMode}
            repoCount={repoCount}
            customAiLogoSrc={customAiLogoSrc}
            onOpenChat={() => setIsChatOpen(true)}
          />

          <ProjectsSection
            projects={projects}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            dataSource={dataSource}
            repoCount={repoCount}
          />

          <EducatorSection />
        </main>

        <Footer />
      </div>

      {/* Layer 50: Floating Gemini AI Portfolio Assistant */}
      <AIChatWidget
        onThinkingChange={setIsAIThinking}
        open={isChatOpen}
        onOpenChange={setIsChatOpen}
      />
    </MotionConfig>
  );
}
