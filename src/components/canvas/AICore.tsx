"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface AICoreProps {
  primaryColor: string;
  secondaryColor: string;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  gridMorphRef: MutableRefObject<number>;
  isThinking?: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPulseSpeed;
  uniform float uDisplacement;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  void main() {
    vec3 p = position;
    float t = uTime * uPulseSpeed;

    // Lightweight layered trigonometric breathing field (100% procedural, zero texture lookups)
    float waveA = sin(p.x * 2.1 + t * 0.9) * cos(p.y * 2.3 - t * 0.7);
    float waveB = sin(p.z * 2.6 + t * 1.1) * cos((p.x + p.y) * 1.7 + t * 0.5);
    float waveC = sin(length(p.xy) * 3.0 - t * 1.3) * 0.45;
    float noise = (waveA * 0.5 + waveB * 0.35 + waveC * 0.15);

    vNoise = noise;
    vec3 displaced = position + normal * (noise * uDisplacement);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uPrimaryColor;
  uniform vec3 uSecondaryColor;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Crisp Fresnel rim glow for holographic AI core depth
    float ndotv = clamp(dot(normal, viewDir), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.35);

    // Smooth energy band sweeping gently across the surface
    float band = smoothstep(0.35, 0.98, sin(vNoise * 3.6 + uTime * 0.85) * 0.5 + 0.5);

    // Blend pure obsidian core interior into luminous Solana neon rim
    vec3 baseObsidian = vec3(0.015, 0.018, 0.032);
    vec3 rimColor = mix(uPrimaryColor, uSecondaryColor, clamp(vNoise * 0.5 + 0.5, 0.0, 1.0));

    // Subtle HDR rim + energy band balanced so typography stays effortless to read
    vec3 glow = rimColor * (fresnel * 1.55 + band * fresnel * 0.68) * uIntensity;
    vec3 innerTint = rimColor * (0.09 + band * 0.16) * uIntensity;
    vec3 color = baseObsidian + innerTint + glow;

    float alpha = clamp(0.58 + fresnel * 0.24, 0.0, 0.85);
    gl_FragColor = vec4(color, alpha);
  }
`;

export function AICore({
  primaryColor,
  secondaryColor,
  pointerRef,
  gridMorphRef,
  isThinking = false,
}: AICoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreShaderRef = useRef<THREE.ShaderMaterial>(null);
  const latticeRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringMatARef = useRef<THREE.MeshBasicMaterial>(null);
  const ringMatBRef = useRef<THREE.MeshBasicMaterial>(null);
  const latticeMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const { size } = useThree();
  const targetPrimary = useMemo(() => new THREE.Color(primaryColor), [primaryColor]);
  const targetSecondary = useMemo(() => new THREE.Color(secondaryColor), [secondaryColor]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPulseSpeed: { value: 1.0 },
      uDisplacement: { value: 0.14 },
      uIntensity: { value: 1.0 },
      uPrimaryColor: { value: new THREE.Color("#14f195") },
      uSecondaryColor: { value: new THREE.Color("#9945ff") },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const isDesktop = size.width >= 1024;
    const morph = gridMorphRef.current;

    // Smoothly transition shader uniforms
    const mat = coreShaderRef.current;
    if (mat) {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uPrimaryColor.value.lerp(targetPrimary, dt * 3.0);
      mat.uniforms.uSecondaryColor.value.lerp(targetSecondary, dt * 3.0);

      const targetSpeed = isThinking ? 2.4 : 1.0;
      const targetDisp = isThinking ? 0.2 : 0.135;
      const targetIntensity = isThinking ? 1.25 : 0.78;

      mat.uniforms.uPulseSpeed.value = THREE.MathUtils.lerp(
        mat.uniforms.uPulseSpeed.value,
        targetSpeed,
        dt * 4.0
      );
      mat.uniforms.uDisplacement.value = THREE.MathUtils.lerp(
        mat.uniforms.uDisplacement.value,
        targetDisp,
        dt * 4.0
      );
      mat.uniforms.uIntensity.value = THREE.MathUtils.lerp(
        mat.uniforms.uIntensity.value,
        targetIntensity,
        dt * 4.0
      );
    }

    // Sync accent hues on wireframe lattice and orbital rings
    if (ringMatARef.current) {
      ringMatARef.current.color.lerp(targetPrimary, dt * 3.0);
      ringMatARef.current.opacity = THREE.MathUtils.lerp(
        ringMatARef.current.opacity,
        isThinking ? 0.65 : 0.4,
        dt * 4.0
      );
    }
    if (ringMatBRef.current) {
      ringMatBRef.current.color.lerp(targetSecondary, dt * 3.0);
      ringMatBRef.current.opacity = THREE.MathUtils.lerp(
        ringMatBRef.current.opacity,
        isThinking ? 0.45 : 0.26,
        dt * 4.0
      );
    }
    if (latticeMatRef.current) {
      latticeMatRef.current.color.lerp(targetPrimary, dt * 3.0);
      latticeMatRef.current.opacity = THREE.MathUtils.lerp(0.2, 0.1, morph);
    }

    // Position smoothly shifts right on hero desktop, centering cleanly into Educator grid
    const group = groupRef.current;
    if (group) {
      const heroX = isDesktop ? 2.15 : 0;
      const targetX = THREE.MathUtils.lerp(heroX, 0, morph) + pointerRef.current.x * 0.48;
      const targetY =
        THREE.MathUtils.lerp(isDesktop ? 0.1 : 0.55, 0, morph) +
        Math.sin(t * 0.55) * 0.14 +
        pointerRef.current.y * 0.32;
      const baseScale = isDesktop ? 1.08 : 0.78;
      const targetScale = baseScale * THREE.MathUtils.lerp(1.0, 0.84, morph);

      group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, dt * 2.8);
      group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, dt * 2.8);
      group.scale.setScalar(THREE.MathUtils.lerp(group.scale.x, targetScale, dt * 2.8));

      group.rotation.y += dt * (isThinking ? 0.45 : 0.16);
      group.rotation.x = THREE.MathUtils.lerp(
        group.rotation.x,
        pointerRef.current.y * 0.24,
        dt * 2.5
      );
    }

    if (latticeRef.current) {
      latticeRef.current.rotation.y -= dt * 0.12;
      latticeRef.current.rotation.z += dt * 0.08;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * (isThinking ? 0.55 : 0.22);
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= dt * (isThinking ? 0.48 : 0.18);
    }
  });

  return (
    <group ref={groupRef} position={[2.15, 0.1, 0]}>
      {/* Procedural Breathing Fresnel AI Core */}
      <mesh>
        <icosahedronGeometry args={[1.62, 5]} />
        <shaderMaterial
          ref={coreShaderRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Architectural Outer Wireframe Lattice */}
      <mesh ref={latticeRef}>
        <icosahedronGeometry args={[1.94, 1]} />
        <meshBasicMaterial
          ref={latticeMatRef}
          color={primaryColor}
          wireframe
          transparent
          opacity={0.28}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Orbital Ring A */}
      <mesh ref={ringARef} rotation={[Math.PI * 0.42, 0.22, 0]}>
        <torusGeometry args={[2.46, 0.015, 12, 96]} />
        <meshBasicMaterial
          ref={ringMatARef}
          color={primaryColor}
          transparent
          opacity={0.58}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Orbital Ring B */}
      <mesh ref={ringBRef} rotation={[-Math.PI * 0.3, -0.4, 0.3]}>
        <torusGeometry args={[2.82, 0.011, 12, 96]} />
        <meshBasicMaterial
          ref={ringMatBRef}
          color={secondaryColor}
          transparent
          opacity={0.38}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
