"use client";

import React, { useEffect, useRef } from "react";

/**
 * Props interface designed to stay 100% compatible with PortfolioShell.tsx
 * Accepts either `isThinking` or `isAIThinking` and optional `gridMorphRef`.
 */
export interface AgentCanvasProps {
  activeCategory?: string;
  isThinking?: boolean;
  isAIThinking?: boolean;
  gridMorphRef?: React.MutableRefObject<number>;
}

type RGB = [number, number, number];

interface Palette {
  c1: RGB;
  c2: RGB;
  c3: RGB;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
}

interface VortexParticle {
  t: number;
  speed: number;
  ribbon: number;
  spread: number;
  phase: number;
  size: number;
  colorIdx: number;
  layer: "front" | "back";
}

interface GlassBubble {
  angle: number;
  dist: number;
  radius: number;
  speed: number;
}

// Category-synced neon color palettes (RGB tuples for smooth lerping)
const THEME_PALETTES: Record<string, Palette> = {
  all:       { c1: [0, 209, 255],  c2: [153, 69, 255], c3: [232, 121, 249] }, // Cyan / Violet / Magenta
  ai:        { c1: [0, 209, 255],  c2: [153, 69, 255], c3: [232, 121, 249] },
  web3:      { c1: [20, 241, 149], c2: [153, 69, 255], c3: [0, 209, 255]   }, // Emerald / Solana Purple
  education: { c1: [250, 204, 21], c2: [0, 209, 255],  c3: [153, 69, 255]  }, // Amber / Cyan
  fullstack: { c1: [99, 102, 241], c2: [0, 209, 255],  c3: [20, 241, 149]  }, // Indigo / Cyan
};

/**
 * Normalizes any category label (e.g., "Web3 & Solana", "AI & Agents", "web3")
 * into a palette key.
 */
function resolvePalette(category?: string): Palette {
  const key = (category || "all").toLowerCase();
  if (key.includes("web3") || key.includes("solana")) return THEME_PALETTES.web3;
  if (key.includes("edu")) return THEME_PALETTES.education;
  if (key.includes("full") || key.includes("stack")) return THEME_PALETTES.fullstack;
  if (key.includes("ai") || key.includes("agent")) return THEME_PALETTES.ai;
  return THEME_PALETTES.all;
}

function lerpRGB(cur: RGB, tgt: RGB, amt: number): void {
  cur[0] += (tgt[0] - cur[0]) * amt;
  cur[1] += (tgt[1] - cur[1]) * amt;
  cur[2] += (tgt[2] - cur[2]) * amt;
}

function rgbStr(arr: RGB, a = 1): string {
  return `rgba(${Math.round(arr[0])},${Math.round(arr[1])},${Math.round(arr[2])},${a})`;
}

/**
 * Liquid Glass AI Core & Bioluminescent Vortex Background Canvas
 * Lightweight 60 FPS procedural 2D/3D-illusion canvas with zero WebGL bloat.
 */
export default function AgentCanvas({
  activeCategory = "All",
  isThinking = false,
  isAIThinking = false,
}: AgentCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Store reactive props in refs so the animation loop never restarts on prop change
  const targetTintRef = useRef<Palette>(resolvePalette(activeCategory));
  const thinkingRef = useRef<boolean>(Boolean(isThinking || isAIThinking));

  useEffect(() => {
    targetTintRef.current = resolvePalette(activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    thinkingRef.current = Boolean(isThinking || isAIThinking);
  }, [isThinking, isAIThinking]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      return;
    }
    if (!ctx) return;

    const context = ctx;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let w = 0;
    let h = 0;
    let time = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    // Current interpolated RGB colors
    const currentTint: Palette = {
      c1: [...targetTintRef.current.c1] as RGB,
      c2: [...targetTintRef.current.c2] as RGB,
      c3: [...targetTintRef.current.c3] as RGB,
    };

    // 1. Ambient Starlight
    const stars: Star[] = Array.from({ length: 75 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.3,
      phase: Math.random() * Math.PI * 2,
    }));

    // 2. Sweeping S-Shaped Fiber-Optic Stardust Vortex Particles
    const VORTEX_COUNT = 340;
    const vortexParticles: VortexParticle[] = Array.from(
      { length: VORTEX_COUNT },
      (_, i) => ({
        t: Math.random(),
        speed: 0.0009 + Math.random() * 0.0014,
        ribbon: i % 5,
        spread: (Math.random() - 0.5) * 95,
        phase: Math.random() * Math.PI * 2,
        size: 0.8 + Math.random() * 1.9,
        colorIdx: i % 3,
        layer: i % 3 === 0 ? "front" : "back",
      })
    );

    // 3. Translucent Orbiting Glass Micro-Bubbles
    const bubbles: GlassBubble[] = [
      { angle: 2.45, dist: 1.48, radius: 13, speed: 0.0032 },
      { angle: 5.35, dist: 1.38, radius: 9,  speed: -0.0026 },
      { angle: 1.05, dist: 1.62, radius: 7,  speed: 0.0022 },
      { angle: 3.85, dist: 1.75, radius: 6,  speed: -0.0035 },
    ];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const drawVortexLayer = (
      cx: number,
      cy: number,
      scale: number,
      layerName: "front" | "back",
      pulseBoost: number
    ) => {
      context.save();
      context.globalCompositeOperation = "lighter";

      for (let i = 0; i < vortexParticles.length; i++) {
        const p = vortexParticles[i];
        if (p.layer !== layerName) continue;

        if (!prefersReducedMotion) {
          p.t += p.speed * (1 + pulseBoost * 1.4);
          if (p.t > 1) p.t -= 1;
        }

        // S-shaped diagonal flow from bottom-left to top-right
        const u = p.t * 2 - 1;
        const baseX = cx + u * w * 0.52;
        const baseY = cy - u * h * 0.36;

        const wave =
          Math.sin(u * 4.2 + p.ribbon * 1.15 - time * (1.2 + pulseBoost)) *
          (85 * scale);
        const swirl =
          Math.cos(u * 6.0 + p.phase + time * 0.9) * (p.spread * scale);

        const px = baseX + wave * 0.65 + swirl * 0.45;
        const py = baseY + wave * 0.85 + swirl * 0.65;

        const edgeFade = Math.sin(p.t * Math.PI);
        const col =
          p.colorIdx === 0
            ? currentTint.c1
            : p.colorIdx === 1
            ? currentTint.c2
            : currentTint.c3;

        context.beginPath();
        context.fillStyle = rgbStr(col, edgeFade * (0.55 + pulseBoost * 0.3));
        context.arc(px, py, p.size * scale, 0, Math.PI * 2);
        context.fill();
      }

      context.restore();
    };

    const drawGlassBubble = (bx: number, by: number, r: number) => {
      const bg = context.createRadialGradient(
        bx - r * 0.3,
        by - r * 0.3,
        r * 0.1,
        bx,
        by,
        r
      );
      bg.addColorStop(0, "rgba(255,255,255,0.22)");
      bg.addColorStop(0.45, rgbStr(currentTint.c2, 0.18));
      bg.addColorStop(0.85, rgbStr(currentTint.c1, 0.38));
      bg.addColorStop(1, "rgba(255,255,255,0.55)");

      context.beginPath();
      context.fillStyle = bg;
      context.arc(bx, by, r, 0, Math.PI * 2);
      context.fill();

      context.beginPath();
      context.fillStyle = "rgba(255,255,255,0.85)";
      context.arc(
        bx - r * 0.32,
        by - r * 0.32,
        Math.max(1.5, r * 0.22),
        0,
        Math.PI * 2
      );
      context.fill();
    };

    const renderFrame = () => {
      const pulseBoost = thinkingRef.current ? 1.0 : 0.0;
      if (!prefersReducedMotion) {
        time += 0.016 * (1 + pulseBoost * 1.35);
      }

      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      lerpRGB(currentTint.c1, targetTintRef.current.c1, 0.04);
      lerpRGB(currentTint.c2, targetTintRef.current.c2, 0.04);
      lerpRGB(currentTint.c3, targetTintRef.current.c3, 0.04);

      // Pure black obsidian base fill
      context.fillStyle = "#000000";
      context.fillRect(0, 0, w, h);

      const scale = Math.min(w / 1280, 1.15);
      const cx = w * (w >= 1024 ? 0.51 : 0.5) + pointer.x * 24;
      const cy = h * 0.5 + pointer.y * 18;
      const R = Math.max(115, Math.min(185, 168 * scale));

      // 1. Ambient Starlight
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle =
          0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 1.4 + s.phase));
        context.fillStyle = `rgba(255,255,255,${twinkle})`;
        context.beginPath();
        context.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        context.fill();
      }

      // 2. Back Bioluminescent Vortex Streams
      drawVortexLayer(cx, cy, scale, "back", pulseBoost);

      // 3. Thin Outer Orbital Ring
      context.save();
      context.strokeStyle = rgbStr(currentTint.c1, 0.16);
      context.lineWidth = 1.1;
      context.beginPath();
      context.arc(cx, cy, R * 1.52, 0, Math.PI * 2);
      context.stroke();
      context.restore();

      // 4. Outer Atmospheric Halo
      const halo = context.createRadialGradient(
        cx,
        cy,
        R * 0.75,
        cx,
        cy,
        R * 1.85
      );
      halo.addColorStop(0, rgbStr(currentTint.c2, 0.24 + pulseBoost * 0.12));
      halo.addColorStop(0.5, rgbStr(currentTint.c1, 0.1));
      halo.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = halo;
      context.beginPath();
      context.arc(cx, cy, R * 1.85, 0, Math.PI * 2);
      context.fill();

      // 5. Liquid Glass AI Core Sphere (Clipped Interior + Plasma Filaments)
      context.save();
      context.beginPath();
      context.arc(cx, cy, R, 0, Math.PI * 2);
      context.clip();

      const coreBg = context.createRadialGradient(
        cx - R * 0.2,
        cy - R * 0.2,
        R * 0.1,
        cx,
        cy,
        R
      );
      coreBg.addColorStop(0, "rgba(18, 22, 42, 0.88)");
      coreBg.addColorStop(0.6, "rgba(8, 10, 22, 0.92)");
      coreBg.addColorStop(1, rgbStr(currentTint.c2, 0.55));
      context.fillStyle = coreBg;
      context.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Swirling inner bioluminescent plasma filaments
      context.globalCompositeOperation = "lighter";
      const filamentColors: RGB[] = [
        currentTint.c1,
        currentTint.c2,
        currentTint.c3,
        [255, 255, 255],
      ];

      for (let f = 0; f < 14; f++) {
        const col = filamentColors[f % filamentColors.length];
        const angle = (f / 14) * Math.PI * 2 + time * (0.28 + (f % 3) * 0.12);
        const startX = cx + Math.cos(angle) * R * 0.95;
        const startY = cy + Math.sin(angle) * R * 0.95;
        const endX =
          cx + Math.cos(angle + Math.PI + Math.sin(time + f) * 0.5) * R * 0.95;
        const endY =
          cy + Math.sin(angle + Math.PI + Math.cos(time + f) * 0.5) * R * 0.95;
        const cp1x = cx + Math.cos(time * 0.9 + f * 1.3) * R * 0.55;
        const cp1y = cy + Math.sin(time * 1.1 + f * 0.9) * R * 0.55;
        const cp2x = cx - Math.sin(time * 0.8 + f) * R * 0.5;
        const cp2y = cy + Math.cos(time * 1.0 + f * 1.4) * R * 0.5;

        context.strokeStyle = rgbStr(
          col,
          (f % 4 === 3 ? 0.35 : 0.45) + pulseBoost * 0.25
        );
        context.lineWidth = f % 4 === 3 ? 1.4 : 2.6;
        context.beginPath();
        context.moveTo(startX, startY);
        context.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
        context.stroke();
      }

      // Central neural energy nucleus
      const nucleus = context.createRadialGradient(cx, cy, 4, cx, cy, R * 0.65);
      nucleus.addColorStop(0, `rgba(255,255,255,${0.55 + pulseBoost * 0.3})`);
      nucleus.addColorStop(0.3, rgbStr(currentTint.c3, 0.42 + pulseBoost * 0.2));
      nucleus.addColorStop(0.65, rgbStr(currentTint.c1, 0.22));
      nucleus.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = nucleus;
      context.beginPath();
      context.arc(cx, cy, R * 0.65, 0, Math.PI * 2);
      context.fill();
      context.restore();

      // 6. Fresnel Rim Lighting + Specular Glass Reflections
      const rimGrad = context.createLinearGradient(
        cx - R,
        cy - R,
        cx + R,
        cy + R
      );
      rimGrad.addColorStop(0, rgbStr(currentTint.c1, 0.9));
      rimGrad.addColorStop(0.5, rgbStr(currentTint.c2, 0.75));
      rimGrad.addColorStop(1, rgbStr(currentTint.c3, 0.85));
      context.strokeStyle = rimGrad;
      context.lineWidth = 2.2;
      context.beginPath();
      context.arc(cx, cy, R, 0, Math.PI * 2);
      context.stroke();

      context.save();
      context.strokeStyle = "rgba(220, 250, 255, 0.72)";
      context.lineWidth = 3.2;
      context.lineCap = "round";
      context.beginPath();
      context.arc(cx, cy, R * 0.91, Math.PI * 1.12, Math.PI * 1.42);
      context.stroke();

      context.strokeStyle = "rgba(232, 180, 255, 0.45)";
      context.lineWidth = 2.0;
      context.beginPath();
      context.arc(cx, cy, R * 0.92, Math.PI * 0.14, Math.PI * 0.36);
      context.stroke();
      context.restore();

      // 7. Orbiting Translucent Glass Micro-Bubbles
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        if (!prefersReducedMotion) b.angle += b.speed;
        const bx = cx + Math.cos(b.angle) * R * b.dist;
        const by = cy + Math.sin(b.angle) * R * b.dist * 0.82;
        drawGlassBubble(bx, by, b.radius * scale);
      }

      // 8. Front Bioluminescent Vortex Streams
      drawVortexLayer(cx, cy, scale, "front", pulseBoost);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resizeCanvas();
    renderFrame();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none overflow-hidden"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Subtle vignette so foreground glass cards and text stay crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.68)_100%)]" />
    </div>
  );
}
