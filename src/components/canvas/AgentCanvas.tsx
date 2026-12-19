"use client";

import {
  Component,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { CATEGORY_MAP, type ProjectCategory } from "@/data/profile";
import { AICore } from "@/components/canvas/AICore";
import { NeuralNetwork } from "@/components/canvas/NeuralNetwork";

interface AgentCanvasProps {
  activeCategory: ProjectCategory;
  gridMorphRef: MutableRefObject<number>;
  isThinking?: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function AgentCanvas({
  activeCategory,
  gridMorphRef,
  isThinking = false,
}: AgentCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [contextLost, setContextLost] = useState(false);

  const meta = CATEGORY_MAP[activeCategory];

  // Track window pointer so background canvas stays pointer-events-none
  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  if (contextLost) {
    return null;
  }

  return (
    <CanvasErrorBoundary fallback={null}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 8.2], fov: 44, near: 0.1, far: 45 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (event: Event) => {
              event.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener("webglcontextlost", handleLost, false);
          }}
        >
          <color attach="background" args={["#000000"]} />
          <fog attach="fog" args={["#000000", 10, 24]} />

          <ambientLight intensity={0.35} />
          <pointLight position={[5, 4, 6]} intensity={0.85} color={meta.accentHex} />

          <AICore
            primaryColor={meta.accentHex}
            secondaryColor={meta.secondaryHex}
            pointerRef={pointerRef}
            gridMorphRef={gridMorphRef}
            isThinking={isThinking}
          />

          <NeuralNetwork
            primaryColor={meta.accentHex}
            secondaryColor={meta.secondaryHex}
            pointerRef={pointerRef}
            gridMorphRef={gridMorphRef}
            isThinking={isThinking}
          />

          <EffectComposer multisampling={0}>
            <Bloom
              luminanceThreshold={0.82}
              mipmapBlur
              intensity={0.4}
            />
          </EffectComposer>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
