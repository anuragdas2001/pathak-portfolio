"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useJourney } from "@/components/journey/JourneyContext";
import { CHAPTER_REGISTRY } from "@/lib/chapters";

interface SceneRigProps {
  journeyProgressRef: React.MutableRefObject<number>;
  activeIndexRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  particleCount: number;
  isHiddenRef: React.MutableRefObject<boolean>;
  onFpsSample?: (fps: number) => void;
}

function JourneySceneRig({
  journeyProgressRef,
  activeIndexRef,
  pointerRef,
  particleCount,
  isHiddenRef,
  onFpsSample,
}: SceneRigProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const ringMeshRef = useRef<THREE.Mesh>(null);

  const targetColorRef = useRef(new THREE.Color(CHAPTER_REGISTRY[0].accent));
  const currentColorRef = useRef(new THREE.Color(CHAPTER_REGISTRY[0].accent));
  const fpsFramesRef = useRef(0);
  const fpsElapsedRef = useRef(0);

  // Camera fly-through spline whose waypoints map to chapters 00 -> 09
  const cameraPath = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.2, 8.2), // 00 Prologue
      new THREE.Vector3(-1.1, 0.5, 7.6), // 01 School
      new THREE.Vector3(1.2, 0.3, 7.2), // 02 College
      new THREE.Vector3(-0.9, -0.3, 6.8), // 03 Media
      new THREE.Vector3(0.8, 0.6, 6.9), // 04 Communication
      new THREE.Vector3(-0.6, 0.1, 6.5), // 05 Teaching
      new THREE.Vector3(1.1, -0.2, 6.2), // 06 MCA Cyber
      new THREE.Vector3(-0.8, 0.4, 6.7), // 07 BDM & HR
      new THREE.Vector3(0.3, 0.1, 7.0), // 08 LLB Law (calm, centered)
      new THREE.Vector3(0, 1.4, 3.6), // 09 Future Horizon fly-through
    ]);
  }, []);

  // Procedural particle constellation (disposed cleanly on unmount)
  const particleGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 3.2 + ((i * 73) % 100) * 0.085;
      const theta = i * 2.39996; // Golden angle distribution
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.cos(phi) * 0.72;
      positions[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 2.5;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [particleCount]);

  const coreGeometry = useMemo(() => new THREE.IcosahedronGeometry(1.45, 1), []);
  const ringGeometry = useMemo(() => new THREE.TorusGeometry(2.35, 0.014, 12, 84), []);

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
      coreGeometry.dispose();
      ringGeometry.dispose();
    };
  }, [particleGeometry, coreGeometry, ringGeometry]);

  const camTargetVec = useMemo(() => new THREE.Vector3(), []);
  const camDesiredVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (isHiddenRef.current) return;

    // Dev-only FPS sampling
    if (onFpsSample) {
      fpsFramesRef.current += 1;
      fpsElapsedRef.current += delta;
      if (fpsElapsedRef.current >= 0.6) {
        onFpsSample(Math.round(fpsFramesRef.current / fpsElapsedRef.current));
        fpsFramesRef.current = 0;
        fpsElapsedRef.current = 0;
      }
    }

    const idx = Math.min(CHAPTER_REGISTRY.length - 1, Math.max(0, activeIndexRef.current));
    const chapterAccent = CHAPTER_REGISTRY[idx]?.accent ?? "#38bdf8";
    targetColorRef.current.set(chapterAccent);
    currentColorRef.current.lerp(targetColorRef.current, Math.min(1, delta * 3.2));

    const progress = journeyProgressRef.current;
    cameraPath.getPointAt(Math.min(1, Math.max(0, progress)), camTargetVec);

    // Subtle pointer parallax in Prologue and gentle fly-through toward Horizon
    const pointerInfluence = idx === 8 ? 0.12 : 0.38; // Restrained in LLB chapter
    camDesiredVec.set(
      camTargetVec.x + pointerRef.current.x * pointerInfluence,
      camTargetVec.y + pointerRef.current.y * pointerInfluence * 0.6,
      camTargetVec.z
    );
    state.camera.position.lerp(camDesiredVec, Math.min(1, delta * 2.5));
    state.camera.lookAt(0, 0, -1.2);

    const t = state.clock.elapsedTime;

    if (pointsRef.current) {
      const mat = pointsRef.current.material as THREE.PointsMaterial;
      mat.color.copy(currentColorRef.current);
      pointsRef.current.rotation.y = t * 0.035 + progress * Math.PI * 0.8;
      pointsRef.current.rotation.x = Math.sin(t * 0.15) * 0.08 + pointerRef.current.y * 0.08;
    }

    if (coreMeshRef.current) {
      const mat = coreMeshRef.current.material as THREE.MeshBasicMaterial;
      mat.color.copy(currentColorRef.current);
      const speedFactor = idx === 8 ? 0.05 : 0.16; // Restrained for LLB
      coreMeshRef.current.rotation.y = t * speedFactor + progress * 2.4;
      coreMeshRef.current.rotation.x = Math.sin(t * 0.2) * 0.2 + progress * 1.1;
      const scale = idx === 6 ? 1.15 : idx === 9 ? 1.35 : 0.95;
      coreMeshRef.current.scale.setScalar(
        THREE.MathUtils.lerp(coreMeshRef.current.scale.x, scale, Math.min(1, delta * 2))
      );
    }

    if (ringMeshRef.current) {
      const mat = ringMeshRef.current.material as THREE.MeshBasicMaterial;
      mat.color.copy(currentColorRef.current);
      ringMeshRef.current.rotation.z = t * 0.12 - progress * 1.8;
      ringMeshRef.current.rotation.x = Math.PI * 0.35 + Math.sin(progress * Math.PI) * 0.4;
    }
  });

  return (
    <>
      <points ref={pointsRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.042}
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh ref={coreMeshRef} geometry={coreGeometry} position={[1.4, -0.2, -1.8]}>
        <meshBasicMaterial wireframe transparent opacity={0.14} />
      </mesh>

      <mesh ref={ringMeshRef} geometry={ringGeometry} position={[1.4, -0.2, -1.8]}>
        <meshBasicMaterial transparent opacity={0.18} />
      </mesh>
    </>
  );
}

export function JourneyCanvas() {
  const { enable3D, journeyProgressRef, activeIndexRef, pointerRef, activeChapter } =
    useJourney();
  const [mountedAfterPaint, setMountedAfterPaint] = useState(false);
  const [particleCount, setParticleCount] = useState(460);
  const [fps, setFps] = useState<number | null>(null);
  const isHiddenRef = useRef(false);

  // Mount WebGL strictly AFTER first paint so DOM LCP stays instant
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMountedAfterPaint(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Pause 3D loop when tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      isHiddenRef.current = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const showDevStats = process.env.NODE_ENV === "development";

  return (
    <>
      {/* Pure CSS mood gradient fallback (always present, zero overhead) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 transition-colors duration-500"
        style={{
          background: `radial-gradient(circle at 75% 20%, var(--chapter-bg-tint), transparent 55%), radial-gradient(circle at 20% 80%, var(--chapter-bg-tint), transparent 50%)`,
        }}
      />

      {/* Persistent Single WebGL Canvas (only when supported and not reduced-motion/low-end) */}
      {mountedAfterPaint && enable3D && (
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 opacity-90">
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.2, 8.2], fov: 46, near: 0.1, far: 45 }}
            gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
          >
            <PerformanceMonitor
              onDecline={() => setParticleCount(200)}
              onIncline={() => setParticleCount(460)}
            />
            <JourneySceneRig
              journeyProgressRef={journeyProgressRef}
              activeIndexRef={activeIndexRef}
              pointerRef={pointerRef}
              particleCount={particleCount}
              isHiddenRef={isHiddenRef}
              onFpsSample={showDevStats ? setFps : undefined}
            />
          </Canvas>
        </div>
      )}

      {/* Dev-only FPS & WebGL status overlay (stripped from production builds) */}
      {showDevStats && (
        <div
          aria-hidden="true"
          className="fixed bottom-3 right-3 z-[90] px-2.5 py-1 rounded bg-black/80 border border-white/15 font-mono text-[10px] text-white/75 pointer-events-none"
        >
          {enable3D ? `WebGL ON · ${fps ?? "--"} fps · pts:${particleCount}` : "WebGL Fallback"} ·{" "}
          {activeChapter}
        </div>
      )}
    </>
  );
}

