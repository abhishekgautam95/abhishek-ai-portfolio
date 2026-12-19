"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NeuralNetworkProps {
  primaryColor: string;
  secondaryColor: string;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  gridMorphRef: MutableRefObject<number>;
  isThinking?: boolean;
}

const NODE_COUNT = 120; // 6 x 5 x 4 lattice when morphed into geometric grid
const GRID_X = 6;
const GRID_Y = 5;
const GRID_Z = 4;
const MAX_CONNECTIONS = 480;
const LINK_DISTANCE = 2.75;
const LINK_DISTANCE_SQ = LINK_DISTANCE * LINK_DISTANCE;

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const POINT_VERTEX_SHADER = /* glsl */ `
  uniform float uPixelRatio;
  uniform float uSize;
  attribute float aScale;
  varying float vAlpha;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 1.0);
    gl_PointSize = clamp(uSize * aScale * uPixelRatio * (10.5 / dist), 2.5, 28.0);
    vAlpha = clamp(1.22 - dist * 0.038, 0.42, 1.0);
  }
`;

const POINT_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying float vAlpha;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float d = length(center);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.06, d);
    float halo = pow(core, 1.9);
    gl_FragColor = vec4(uColor * (1.2 + halo * 1.15) * uIntensity, halo * vAlpha);
  }
`;

export function NeuralNetwork({
  primaryColor,
  secondaryColor,
  pointerRef,
  gridMorphRef,
  isThinking = false,
}: NeuralNetworkProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pointMatRef = useRef<THREE.ShaderMaterial>(null);
  const lineMatRef = useRef<THREE.LineBasicMaterial>(null);
  const smoothedMorphRef = useRef(0);

  const targetPrimary = useMemo(() => new THREE.Color(primaryColor), [primaryColor]);
  const targetSecondary = useMemo(() => new THREE.Color(secondaryColor), [secondaryColor]);

  // Deterministic pre-computed cloud + structured grid coordinates (zero GC in render)
  const {
    spherePositions,
    gridPositions,
    phases,
    pointGeometry,
    lineGeometry,
  } = useMemo(() => {
    const rng = mulberry32(954820);
    const sphere = new Float32Array(NODE_COUNT * 3);
    const grid = new Float32Array(NODE_COUNT * 3);
    const current = new Float32Array(NODE_COUNT * 3);
    const lines = new Float32Array(MAX_CONNECTIONS * 6);
    const nodeScales = new Float32Array(NODE_COUNT);
    const nodePhases = new Float32Array(NODE_COUNT);

    for (let i = 0; i < NODE_COUNT; i++) {
      // Organic spherical shell cloud
      const radius = 3.1 + rng() * 3.8;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);

      const sx = radius * Math.sin(phi) * Math.cos(theta) * 1.25;
      const sy = radius * Math.cos(phi) * 0.82;
      const sz = radius * Math.sin(phi) * Math.sin(theta) * 0.9 - 0.8;

      sphere[i * 3] = sx;
      sphere[i * 3 + 1] = sy;
      sphere[i * 3 + 2] = sz;

      // Clean geometric 3D lattice grid (6 x 5 x 4) for Educator section
      const ix = i % GRID_X;
      const iy = Math.floor(i / GRID_X) % GRID_Y;
      const iz = Math.floor(i / (GRID_X * GRID_Y));

      grid[i * 3] = (ix - (GRID_X - 1) / 2) * 1.65;
      grid[i * 3 + 1] = (iy - (GRID_Y - 1) / 2) * 1.25;
      grid[i * 3 + 2] = (iz - (GRID_Z - 1) / 2) * 1.45 - 1.2;

      current[i * 3] = sx;
      current[i * 3 + 1] = sy;
      current[i * 3 + 2] = sz;

      nodeScales[i] = 0.65 + rng() * 1.1;
      nodePhases[i] = rng() * Math.PI * 2;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(current, 3));
    pGeo.setAttribute("aScale", new THREE.BufferAttribute(nodeScales, 1));

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.BufferAttribute(lines, 3));
    lGeo.setDrawRange(0, 0);

    return {
      spherePositions: sphere,
      gridPositions: grid,
      phases: nodePhases,
      pointGeometry: pGeo,
      lineGeometry: lGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      pointGeometry.dispose();
      lineGeometry.dispose();
    };
  }, [pointGeometry, lineGeometry]);

  const pointUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#14f195") },
      uIntensity: { value: 0.9 },
      uPixelRatio: { value: 1.0 },
      uSize: { value: 14.0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    smoothedMorphRef.current = THREE.MathUtils.lerp(
      smoothedMorphRef.current,
      gridMorphRef.current,
      dt * 3.0
    );
    const morph = smoothedMorphRef.current;

    // Gentle parallax rotation on the entire neural mesh
    const group = groupRef.current;
    if (group) {
      const targetRotY =
        THREE.MathUtils.lerp(t * 0.045, 0.14, morph) + pointerRef.current.x * 0.18;
      const targetRotX =
        THREE.MathUtils.lerp(0, 0.16, morph) + pointerRef.current.y * 0.14;

      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, dt * 2.2);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, dt * 2.2);
    }

    // Update shader colors and pulse intensity
    if (pointMatRef.current) {
      pointMatRef.current.uniforms.uColor.value.lerp(targetPrimary, dt * 3.0);
      pointMatRef.current.uniforms.uPixelRatio.value = state.viewport.dpr;
      pointMatRef.current.uniforms.uIntensity.value = THREE.MathUtils.lerp(
        pointMatRef.current.uniforms.uIntensity.value,
        isThinking ? 1.2 : 0.82,
        dt * 4.0
      );
    }
    if (lineMatRef.current) {
      lineMatRef.current.color.lerp(targetSecondary, dt * 3.0);
      lineMatRef.current.opacity = THREE.MathUtils.lerp(
        lineMatRef.current.opacity,
        THREE.MathUtils.lerp(0.2, 0.28, morph),
        dt * 3.0
      );
    }

    // Read attribute arrays directly from mesh refs (zero allocations, React Compiler safe)
    const pointsMesh = pointsRef.current;
    const linesMesh = linesRef.current;
    if (!pointsMesh || !linesMesh) return;

    const posAttr = pointsMesh.geometry.getAttribute("position") as THREE.BufferAttribute;
    const lineAttr = linesMesh.geometry.getAttribute("position") as THREE.BufferAttribute;
    const posArray = posAttr.array as Float32Array;
    const lineArray = lineAttr.array as Float32Array;

    // Morph each node between scattered neural cloud and clean geometric lattice
    const driftAmp = (1.0 - morph) * (isThinking ? 0.16 : 0.09);
    for (let i = 0; i < NODE_COUNT; i++) {
      const i3 = i * 3;
      const phase = phases[i];

      const sx = spherePositions[i3] + Math.sin(t * 0.45 + phase) * driftAmp;
      const sy = spherePositions[i3 + 1] + Math.cos(t * 0.38 + phase) * driftAmp;
      const sz = spherePositions[i3 + 2] + Math.sin(t * 0.32 + phase * 1.3) * driftAmp;

      const gx = gridPositions[i3];
      const gy = gridPositions[i3 + 1];
      const gz = gridPositions[i3 + 2];

      posArray[i3] = sx + (gx - sx) * morph;
      posArray[i3 + 1] = sy + (gy - sy) * morph;
      posArray[i3 + 2] = sz + (gz - sz) * morph;
    }

    posAttr.needsUpdate = true;

    // Recompute synaptic edge connections with zero allocations
    let segmentIndex = 0;
    const maxSegments = MAX_CONNECTIONS;
    const distThresholdSq = THREE.MathUtils.lerp(
      LINK_DISTANCE_SQ,
      1.78 * 1.78, // Clean orthogonal edges in grid mode
      morph
    );

    for (let i = 0; i < NODE_COUNT && segmentIndex < maxSegments; i++) {
      const ax = posArray[i * 3];
      const ay = posArray[i * 3 + 1];
      const az = posArray[i * 3 + 2];

      for (let j = i + 1; j < NODE_COUNT && segmentIndex < maxSegments; j++) {
        const dx = ax - posArray[j * 3];
        const dy = ay - posArray[j * 3 + 1];
        const dz = az - posArray[j * 3 + 2];
        const dSq = dx * dx + dy * dy + dz * dz;

        if (dSq < distThresholdSq) {
          const offset = segmentIndex * 6;
          lineArray[offset] = ax;
          lineArray[offset + 1] = ay;
          lineArray[offset + 2] = az;
          lineArray[offset + 3] = posArray[j * 3];
          lineArray[offset + 4] = posArray[j * 3 + 1];
          lineArray[offset + 5] = posArray[j * 3 + 2];
          segmentIndex++;
        }
      }
    }

    lineAttr.needsUpdate = true;
    linesMesh.geometry.setDrawRange(0, segmentIndex * 2);
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={pointGeometry}>
        <shaderMaterial
          ref={pointMatRef}
          vertexShader={POINT_VERTEX_SHADER}
          fragmentShader={POINT_FRAGMENT_SHADER}
          uniforms={pointUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>

      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial
          ref={lineMatRef}
          color={secondaryColor}
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}
