"use client";

import React, {
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

/**
 * Custom hook to detect the user's `prefers-reduced-motion` accessibility setting.
 * Automatically disables 3D tilt and magnetic translation when reduced motion is enabled.
 */
function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

/* =========================================================
   1. SPOTLIGHT + 3D TILT CARD COMPONENT
   ========================================================= */
export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Enable subtle ±3deg 3D perspective tilt on hover (default: true) */
  tilt?: boolean;
  /** Max tilt angle in degrees (default: 3) */
  maxTilt?: number;
  /** Spotlight primary glow color (default: Electric Cyan) */
  spotlightColor?: string;
  /** Secondary ambient glow color (default: Solana Purple) */
  secondaryColor?: string;
  /** Optional className for the inner content wrapper */
  contentClassName?: string;
}

/**
 * Frosted glass card wrapper featuring:
 * - GPU-accelerated mouse-tracking radial spotlight glow
 * - Smooth cubic-bezier elevation lift & neon border illumination
 * - Optional subtle 3D perspective tilt that resets cleanly on pointer leave
 */
export function SpotlightCard({
  children,
  className = "",
  contentClassName = "relative z-[2] h-full",
  tilt = true,
  maxTilt = 3,
  spotlightColor = "rgba(0, 209, 255, 0.16)",
  secondaryColor = "rgba(153, 69, 255, 0.10)",
  onPointerMove,
  onPointerLeave,
  style,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [coords, setCoords] = useState({ x: 50, y: 50, isPx: false });

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setCoords({ x, y, isPx: true });

        if (tilt && !reducedMotion) {
          const nx = x / rect.width - 0.5;
          const ny = y / rect.height - 0.5;
          const rx = (-ny * maxTilt * 2).toFixed(2);
          const ry = (nx * maxTilt * 2).toFixed(2);
          el.style.transform = `perspective(1000px) translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        }
      }
      onPointerMove?.(e);
    },
    [tilt, maxTilt, reducedMotion, onPointerMove]
  );

  const handlePointerEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      setIsHovered(false);
      if (cardRef.current) {
        cardRef.current.style.transform = "";
      }
      onPointerLeave?.(e);
    },
    [onPointerLeave]
  );

  const spotlightPosition = coords.isPx
    ? `${coords.x}px ${coords.y}px`
    : `${coords.x}% ${coords.y}%`;

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition: reducedMotion
          ? "border-color 0.25s ease, box-shadow 0.25s ease"
          : "transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.32s ease, box-shadow 0.36s ease, background-color 0.32s ease",
        willChange: reducedMotion ? "auto" : "transform",
        ...style,
      }}
      className={[
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d14]/82 backdrop-blur-xl",
        "hover:border-[#00D1FF]/45 hover:shadow-[0_20px_48px_rgba(0,0,0,0.65),0_0_36px_rgba(153,69,255,0.18),0_0_24px_rgba(0,209,255,0.14)]",
        !tilt && !reducedMotion ? "hover:-translate-y-1.5" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {/* Dynamic Mouse-Tracking Radial Spotlight Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlightPosition}, ${spotlightColor}, ${secondaryColor} 42%, transparent 72%)`,
        }}
      />

      {/* Foreground Card Content */}
      <div className={contentClassName}>{children}</div>
    </div>
  );
}

/* =========================================================
   2. MAGNETIC + PLASMA GLOW + RIPPLE BUTTON WRAPPER
   ========================================================= */
export interface MagneticProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Magnetic pull strength in pixels (default: 12) */
  strength?: number;
  /** Enable diagonal light-shimmer sweep on hover (default: false) */
  shimmer?: boolean;
  /** Enable glowing neon border aura & cursor-tracking plasma flare (default: true) */
  plasmaGlow?: boolean;
  /** Accent glow color for cursor flare & click ripple (default: Electric Cyan) */
  glowColor?: string;
  /** Optional className for the inner content wrapper */
  contentClassName?: string;
}

interface RippleItem {
  id: number;
  x: number;
  y: number;
}

/**
 * Magnetic hover wrapper for CTAs, nav buttons, and floating triggers:
 * - Elastic magnetic cursor pull & tactile press feedback
 * - Live cursor-tracking radial plasma flare inside the button
 * - Animated neon outer glow aura on hover
 * - Expanding click shockwave ripple from exact pointer coordinates
 * - Optional diagonal light-shimmer sweep
 */
export function MagneticHover({
  children,
  className = "",
  contentClassName = "relative z-[1] inline-flex",
  strength = 12,
  shimmer = false,
  plasmaGlow = true,
  glowColor = "rgba(0, 209, 255, 0.45)",
  onPointerMove,
  onPointerLeave,
  onPointerDown,
  style,
  ...rest
}: MagneticProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursor, setCursor] = useState({ x: 50, y: 50, isPx: false });
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = wrapRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setCursor({ x, y, isPx: true });

        if (!reducedMotion) {
          const dx = (x / rect.width - 0.5) * strength;
          const dy = (y / rect.height - 0.5) * strength;
          const scale = isPressed ? 0.96 : 1.04;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 3).toFixed(1)}px, 0) scale(${scale})`;
        }
      }
      onPointerMove?.(e);
    },
    [reducedMotion, strength, isPressed, onPointerMove]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      setHovered(false);
      setIsPressed(false);
      if (wrapRef.current) {
        wrapRef.current.style.transform = "";
      }
      onPointerLeave?.(e);
    },
    [onPointerLeave]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      setIsPressed(true);
      if (!reducedMotion && wrapRef.current) {
        const rect = wrapRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now() + Math.random();
        setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 650);
      }
      onPointerDown?.(e);
    },
    [reducedMotion, onPointerDown]
  );

  const handlePointerUp = useCallback(() => {
    setIsPressed(false);
  }, []);

  const glowPos = cursor.isPx
    ? `${cursor.x}px ${cursor.y}px`
    : `${cursor.x}% ${cursor.y}%`;

  return (
    <div
      ref={wrapRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      style={{
        transition: reducedMotion
          ? "box-shadow 0.25s ease"
          : "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.34s ease",
        boxShadow:
          hovered && plasmaGlow
            ? `0 12px 32px rgba(0, 0, 0, 0.55), 0 0 28px ${glowColor}, 0 0 18px rgba(153, 69, 255, 0.3)`
            : undefined,
        willChange: reducedMotion ? "auto" : "transform",
        ...style,
      }}
      className={`relative inline-flex overflow-hidden rounded-xl ${className}`}
      {...rest}
    >
      {/* Button Content */}
      <div className={contentClassName}>{children}</div>

      {/* Cursor-Tracking Radial Plasma Flare */}
      {plasmaGlow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(120px circle at ${glowPos}, rgba(255, 255, 255, 0.32), ${glowColor} 45%, transparent 75%)`,
            mixBlendMode: "screen",
          }}
        />
      )}

      {/* Animated Crisp 1px Neon Rim Highlight on Hover */}
      {plasmaGlow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            boxShadow: `inset 0 0 0 1px rgba(255, 255, 255, 0.35), inset 0 0 14px ${glowColor}`,
          }}
        />
      )}

      {/* Expanding Click Shockwave Ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute z-[4] h-16 w-16 rounded-full"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            background: `radial-gradient(circle, rgba(255,255,255,0.65) 0%, ${glowColor} 45%, transparent 72%)`,
            animation:
              "magneticRipple 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards",
          }}
        />
      ))}

      {/* Optional Diagonal Light-Shimmer Sweep */}
      {shimmer && !reducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-[5] w-2/3 -skew-x-[22deg]"
          style={{
            background:
              "linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%)",
            left: hovered ? "150%" : "-130%",
            transition: "left 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      )}
    </div>
  );
}
