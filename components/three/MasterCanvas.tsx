"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import type { LensId } from "@/data/types";
import { CHAPTER_REGISTRY, LENS_OPTIONS } from "@/lib/chapters";
import { useJourney } from "@/components/journey/JourneyContext";

interface WorldRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeIndexRef: React.MutableRefObject<number>;
  activeLensRef: React.MutableRefObject<LensId>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  particleCount: number;
  isHiddenRef: React.MutableRefObject<boolean>;
  onFpsSample?: (fps: number) => void;
}

const LENS_COLOR_MAP: Record<LensId, string> = Object.fromEntries(
  LENS_OPTIONS.map((l) => [l.id, l.color])
) as Record<LensId, string>;

function JourneyWorldRig({
  scrollProgressRef,
  activeIndexRef,
  activeLensRef,
  pointerRef,
  particleCount,
  isHiddenRef,
  onFpsSample,
}: WorldRigProps) {
  const starfieldRef = useRef<THREE.Points>(null);
  const heroCoreRef = useRef<THREE.Group>(null);
  const osintGlobeRef = useRef<THREE.Group>(null);
  const horizonGateRef = useRef<THREE.Group>(null);
  const waypointGroupRef = useRef<THREE.Group>(null);

  const targetColorRef = useRef(new THREE.Color(CHAPTER_REGISTRY[0].accent));
  const currentColorRef = useRef(new THREE.Color(CHAPTER_REGISTRY[0].accent));
  const fpsFramesRef = useRef(0);
  const fpsElapsedRef = useRef(0);

  // Camera fly-through CatmullRomCurve3 passing waypoints 00 -> 10
  const cameraCurve = useMemo(() => {
    const pts = CHAPTER_REGISTRY.map((c) => new THREE.Vector3(...c.waypoint));
    return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.45);
  }, []);

  // Waypoint rings positioned along the trajectory for Future Goals camera fly-through
  const waypointRings = useMemo(() => {
    return CHAPTER_REGISTRY.slice(1, 10).map((chap, idx) => {
      const t = (idx + 1) / (CHAPTER_REGISTRY.length - 1);
      const pos = cameraCurve.getPointAt(t);
      return {
        slug: chap.slug,
        accent: chap.accent,
        position: [pos.x * 0.65, pos.y * 0.65, pos.z - 2.4] as [number, number, number],
        radius: 0.72 + (idx % 3) * 0.16,
      };
    });
  }, [cameraCurve]);

  const starGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const angle = i * 2.3999632;
      const radius = 2.6 + ((i * 37) % 100) * 0.065;
      const z = 7.5 - (i / particleCount) * 24.0;
      positions[i3] = Math.cos(angle) * radius;
      positions[i3 + 1] = Math.sin(angle) * radius * 0.64;
      positions[i3 + 2] = z;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [particleCount]);

  const heroOrbGeometry = useMemo(() => new THREE.IcosahedronGeometry(1.15, 1), []);
  const heroRingGeometry = useMemo(() => new THREE.TorusGeometry(1.75, 0.012, 10, 96), []);
  const globeGeometry = useMemo(() => new THREE.IcosahedronGeometry(1.35, 2), []);
  const waypointTorusGeometry = useMemo(() => new THREE.TorusGeometry(1, 0.014, 8, 64), []);
  const horizonHaloGeometry = useMemo(() => new THREE.TorusGeometry(2.4, 0.025, 12, 96), []);

  useEffect(() => {
    return () => {
      starGeometry.dispose();
      heroOrbGeometry.dispose();
      heroRingGeometry.dispose();
      globeGeometry.dispose();
      waypointTorusGeometry.dispose();
      horizonHaloGeometry.dispose();
    };
  }, [
    starGeometry,
    heroOrbGeometry,
    heroRingGeometry,
    globeGeometry,
    waypointTorusGeometry,
    horizonHaloGeometry,
  ]);

  const camTargetVec = useMemo(() => new THREE.Vector3(), []);
  const camLookVec = useMemo(() => new THREE.Vector3(), []);
  const camDesiredVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (isHiddenRef.current) return;

    if (onFpsSample) {
      fpsFramesRef.current += 1;
      fpsElapsedRef.current += delta;
      if (fpsElapsedRef.current >= 0.7) {
        onFpsSample(Math.round(fpsFramesRef.current / fpsElapsedRef.current));
        fpsFramesRef.current = 0;
        fpsElapsedRef.current = 0;
      }
    }

    const idx = Math.min(CHAPTER_REGISTRY.length - 1, Math.max(0, activeIndexRef.current));
    const lens = activeLensRef.current;
    const desiredHex =
      idx === 0 && lens !== "all" ? LENS_COLOR_MAP[lens] : CHAPTER_REGISTRY[idx]?.accent ?? "#38bdf8";

    targetColorRef.current.set(desiredHex);
    currentColorRef.current.lerp(targetColorRef.current, Math.min(1, delta * 3.0));

    const progress = Math.min(1, Math.max(0, scrollProgressRef.current));
    cameraCurve.getPointAt(progress, camTargetVec);
    cameraCurve.getPointAt(Math.min(1, progress + 0.07), camLookVec);

    // Restrained pointer parallax for LLB Law chapter (index 8)
    const pointerStrength = idx === 8 ? 0.08 : 0.34;
    camDesiredVec.set(
      camTargetVec.x + pointerRef.current.x * pointerStrength,
      camTargetVec.y + pointerRef.current.y * pointerStrength * 0.55,
      camTargetVec.z
    );
    state.camera.position.lerp(camDesiredVec, Math.min(1, delta * 2.5));
    state.camera.lookAt(camLookVec.x * 0.45, camLookVec.y * 0.45, camLookVec.z - 2.6);

    const t = state.clock.elapsedTime;

    if (starfieldRef.current) {
      const mat = starfieldRef.current.material as THREE.PointsMaterial;
      mat.color.copy(currentColorRef.current);
      starfieldRef.current.rotation.z = t * 0.018 + progress * 0.65;
    }

    if (heroCoreRef.current) {
      heroCoreRef.current.rotation.y = t * 0.16 + pointerRef.current.x * 0.35;
      heroCoreRef.current.rotation.x = Math.sin(t * 0.25) * 0.14 + pointerRef.current.y * 0.22;
      const lensScale = lens === "all" ? 1 : 1.08;
      heroCoreRef.current.scale.setScalar(
        THREE.MathUtils.lerp(heroCoreRef.current.scale.x, lensScale, Math.min(1, delta * 3))
      );
      heroCoreRef.current.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        if (mat?.color) mat.color.copy(currentColorRef.current);
      });
    }

    if (osintGlobeRef.current) {
      osintGlobeRef.current.rotation.y = t * 0.22;
      osintGlobeRef.current.rotation.z = Math.sin(t * 0.18) * 0.12;
      const mcaProximity = idx === 6 ? 0.32 : idx === 5 || idx === 7 ? 0.12 : 0.04;
      osintGlobeRef.current.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        if (mat) {
          mat.opacity = THREE.MathUtils.lerp(mat.opacity, mcaProximity, Math.min(1, delta * 3));
        }
      });
    }

    if (waypointGroupRef.current) {
      waypointGroupRef.current.children.forEach((child, i) => {
        child.rotation.z = t * 0.12 * (i % 2 === 0 ? 1 : -1);
      });
    }

    if (horizonGateRef.current) {
      horizonGateRef.current.rotation.z = t * 0.09;
      horizonGateRef.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.3) * 0.08;
    }
  });

  return (
    <>
      {/* Continuous Depth Starfield */}
      <points ref={starfieldRef} geometry={starGeometry}>
        <pointsMaterial
          size={0.036}
          transparent
          opacity={0.42}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Prologue Interactive Geodesic Core */}
      <group ref={heroCoreRef} position={[1.35, 0.15, 5.2]}>
        <mesh geometry={heroOrbGeometry}>
          <meshBasicMaterial wireframe transparent opacity={0.14} />
        </mesh>
        <mesh geometry={heroRingGeometry} rotation={[Math.PI * 0.36, 0.25, 0]}>
          <meshBasicMaterial transparent opacity={0.22} />
        </mesh>
      </group>

      {/* MCA Decorative Wireframe OSINT Globe */}
      <group ref={osintGlobeRef} position={[1.4, -0.2, -7.8]}>
        <mesh geometry={globeGeometry}>
          <meshBasicMaterial color="#00ff9c" wireframe transparent opacity={0.08} />
        </mesh>
        <mesh geometry={heroRingGeometry} rotation={[Math.PI * 0.48, 0.2, 0]} scale={0.95}>
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.14} />
        </mesh>
      </group>

      {/* Chapter Waypoint Rings along the Camera Fly-Through */}
      <group ref={waypointGroupRef}>
        {waypointRings.map((ring) => (
          <mesh
            key={ring.slug}
            geometry={waypointTorusGeometry}
            position={ring.position}
            scale={ring.radius}
          >
            <meshBasicMaterial color={ring.accent} transparent opacity={0.14} />
          </mesh>
        ))}
      </group>

      {/* Chapter 09 Future Horizon Convergence Halo */}
      <group ref={horizonGateRef} position={[0, 0.7, -15.4]}>
        <mesh geometry={horizonHaloGeometry}>
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.24} />
        </mesh>
        <mesh geometry={horizonHaloGeometry} scale={0.68} rotation={[0.4, 0.2, 0]}>
          <meshBasicMaterial color="#f472b6" transparent opacity={0.2} />
        </mesh>
      </group>
    </>
  );
}

export function MasterCanvas() {
  const {
    enable3D,
    scrollProgressRef,
    activeIndexRef,
    activeLensRef,
    pointerRef,
    activeChapter,
  } = useJourney();
  const [mountedAfterPaint, setMountedAfterPaint] = useState(false);
  const [particleCount, setParticleCount] = useState(520);
  const [fps, setFps] = useState<number | null>(null);
  const isHiddenRef = useRef(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMountedAfterPaint(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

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
      {/* Mandatory CSS Gradient Atmospheric Fallback (also blends with 3D) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 transition-colors duration-500"
        style={{
          background:
            "radial-gradient(circle at 80% 18%, var(--chapter-bg-tint), transparent 54%), radial-gradient(circle at 18% 82%, var(--chapter-bg-tint), transparent 52%)",
        }}
      />

      {mountedAfterPaint && enable3D && (
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 opacity-90">
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.2, 8.8], fov: 44, near: 0.1, far: 60 }}
            gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
          >
            <PerformanceMonitor
              onDecline={() => setParticleCount(200)}
              onIncline={() => setParticleCount(520)}
            />
            <JourneyWorldRig
              scrollProgressRef={scrollProgressRef}
              activeIndexRef={activeIndexRef}
              activeLensRef={activeLensRef}
              pointerRef={pointerRef}
              particleCount={particleCount}
              isHiddenRef={isHiddenRef}
              onFpsSample={showDevStats ? setFps : undefined}
            />
          </Canvas>
        </div>
      )}

      {showDevStats && (
        <div
          aria-hidden="true"
          className="fixed bottom-3 right-3 z-[90] px-2.5 py-1 rounded-full bg-black/75 border border-white/10 font-mono text-[10px] text-white/75 pointer-events-none"
        >
          {enable3D ? `WebGL · ${fps ?? "--"} fps` : "Fallback"} · {activeChapter}
        </div>
      )}
    </>
  );
}

