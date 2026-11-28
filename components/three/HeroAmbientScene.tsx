"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMotionPreference } from "@/components/shell/MotionPreferenceContext";

interface HeroAmbientSceneProps {
  accentColor?: string;
  variant?: "home" | "future";
}

const VERTEX_SHADER = `
  uniform float uTime;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.28 + aPhase + pos.x * 0.4) * 0.16;
    pos.x += cos(uTime * 0.22 + aPhase + pos.z * 0.3) * 0.14;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (140.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
    vAlpha = clamp(0.14 + 0.22 * sin(uTime * 0.45 + aPhase), 0.08, 0.38);
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, dist);
    gl_FragColor = vec4(uColor, soft * vAlpha);
  }
`;

function CalmParticleField({
  accentColor,
  pausedRef,
  variant,
}: {
  accentColor: string;
  pausedRef: React.MutableRefObject<boolean>;
  variant: "home" | "future";
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const count = variant === "future" ? 180 : 220;

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const angle = i * 2.3999632;
      const radius = 1.6 + ((i * 37) % 100) * 0.068;
      positions[i3] = Math.cos(angle) * radius;
      positions[i3 + 1] =
        variant === "future"
          ? Math.abs(Math.sin(angle)) * radius * 0.42 - 0.5
          : Math.sin(angle) * radius * 0.55;
      positions[i3 + 2] = -2.0 - ((i * 17) % 50) * 0.16;
      scales[i] = 0.8 + ((i * 13) % 8) * 0.14;
      phases[i] = (i * 0.41) % (Math.PI * 2);
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return geo;
  }, [count, variant]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(accentColor) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uColor.value.set(accentColor);
    }
  }, [accentColor]);

  useEffect(() => {
    const material = matRef.current;
    return () => {
      geometry.dispose();
      material?.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    if (pausedRef.current || !matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function HeroAmbientScene({
  accentColor = "#e8e6e1",
  variant = "home",
}: HeroAmbientSceneProps) {
  const { enable3D } = useMotionPreference();
  const [afterPaint, setAfterPaint] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setAfterPaint(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const updatePause = () => {
      pausedRef.current = document.hidden;
    };
    document.addEventListener("visibilitychange", updatePause);

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const isVisible = entries[0]?.isIntersecting ?? true;
          pausedRef.current = document.hidden || !isVisible;
        },
        { threshold: 0.01 }
      );
      observer.observe(el);
    }

    return () => {
      document.removeEventListener("visibilitychange", updatePause);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden"
    >
      {/* Mandatory static CSS fallback / soft base atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === "future"
              ? `radial-gradient(ellipse 70% 45% at 50% 85%, color-mix(in srgb, ${accentColor} 12%, transparent), transparent 70%)`
              : `radial-gradient(ellipse 65% 50% at 72% 24%, color-mix(in srgb, ${accentColor} 8%, transparent), transparent 70%)`,
        }}
      />

      {afterPaint && enable3D && (
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.2], fov: 42, near: 0.1, far: 30 }}
          gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
          className="opacity-85"
        >
          <CalmParticleField
            accentColor={accentColor}
            pausedRef={pausedRef}
            variant={variant}
          />
        </Canvas>
      )}
    </div>
  );
}

