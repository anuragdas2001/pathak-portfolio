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
  isStandaloneRef: React.MutableRefObject<boolean>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  particleCount: number;
  isHiddenRef: React.MutableRefObject<boolean>;
  onFpsSample?: (fps: number) => void;
}

const LENS_COLOR_MAP: Record<LensId, string> = Object.fromEntries(
  LENS_OPTIONS.map((l) => [l.id, l.color])
) as Record<LensId, string>;

const BOKEH_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uScroll;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.45 + aPhase + pos.x * 0.6) * 0.22;
    pos.x += cos(uTime * 0.32 + aPhase + pos.z * 0.4) * 0.18;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (210.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
    vAlpha = clamp(0.18 + 0.35 * sin(uTime * 0.7 + aPhase), 0.12, 0.55);
  }
`;

const BOKEH_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = smoothstep(0.5, 0.05, dist);
    gl_FragColor = vec4(uColor, glow * vAlpha);
  }
`;

function JourneyWorldRig({
  scrollProgressRef,
  activeIndexRef,
  activeLensRef,
  isStandaloneRef,
  pointerRef,
  particleCount,
  isHiddenRef,
  onFpsSample,
}: WorldRigProps) {
  const bokehPointsRef = useRef<THREE.Points>(null);
  const bokehMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const heroSculptureRef = useRef<THREE.Group>(null);
  const shardInstancesRef = useRef<THREE.InstancedMesh>(null);
  const osintGlobeRef = useRef<THREE.Group>(null);
  const horizonGateRef = useRef<THREE.Group>(null);
  const waypointGroupRef = useRef<THREE.Group>(null);

  const targetColorRef = useRef(new THREE.Color(CHAPTER_REGISTRY[0].accent));
  const currentColorRef = useRef(new THREE.Color(CHAPTER_REGISTRY[0].accent));
  const fpsFramesRef = useRef(0);
  const fpsElapsedRef = useRef(0);

  const cameraCurve = useMemo(() => {
    const pts = CHAPTER_REGISTRY.map((c) => new THREE.Vector3(...c.waypoint));
    return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.45);
  }, []);

  const waypointRings = useMemo(() => {
    return CHAPTER_REGISTRY.slice(1, 10).map((chap, idx) => {
      const t = (idx + 1) / (CHAPTER_REGISTRY.length - 1);
      const pos = cameraCurve.getPointAt(t);
      return {
        slug: chap.slug,
        accent: chap.accent,
        position: [pos.x * 0.65, pos.y * 0.65, pos.z - 2.4] as [number, number, number],
        radius: 0.8 + (idx % 3) * 0.18,
      };
    });
  }, [cameraCurve]);

  // Custom GPU shader bokeh particle lattice
  const bokehGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const angle = i * 2.3999632;
      const radius = 2.2 + ((i * 41) % 100) * 0.085;
      const z = 8.4 - (i / particleCount) * 26.0;
      positions[i3] = Math.cos(angle) * radius;
      positions[i3 + 1] = Math.sin(angle) * radius * 0.65;
      positions[i3 + 2] = z;
      scales[i] = 0.75 + ((i * 19) % 10) * 0.16;
      phases[i] = (i * 0.37) % (Math.PI * 2);
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return geo;
  }, [particleCount]);

  const bokehUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uColor: { value: new THREE.Color(CHAPTER_REGISTRY[0].accent) },
    }),
    []
  );

  // Instanced translucent geometric shards along the spine (1 draw call)
  const shardCount = 36;
  const shardGeometry = useMemo(() => new THREE.OctahedronGeometry(0.16, 0), []);
  const shardData = useMemo(() => {
    return Array.from({ length: shardCount }, (_, i) => {
      const angle = i * 1.6180339 * Math.PI;
      const r = 2.4 + (i % 5) * 0.55;
      return {
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * r * 0.58,
        z: 7.0 - i * 0.64,
        speed: 0.35 + (i % 4) * 0.18,
      };
    });
  }, []);

  const heroKnotGeometry = useMemo(() => new THREE.TorusKnotGeometry(1.05, 0.24, 110, 18, 2, 3), []);
  const heroRingGeometry = useMemo(() => new THREE.TorusGeometry(2.1, 0.012, 10, 96), []);
  const globeGeometry = useMemo(() => new THREE.IcosahedronGeometry(1.42, 2), []);
  const waypointTorusGeometry = useMemo(() => new THREE.TorusGeometry(1, 0.015, 8, 64), []);
  const horizonHaloGeometry = useMemo(() => new THREE.TorusGeometry(2.6, 0.028, 12, 96), []);

  useEffect(() => {
    return () => {
      bokehGeometry.dispose();
      shardGeometry.dispose();
      heroKnotGeometry.dispose();
      heroRingGeometry.dispose();
      globeGeometry.dispose();
      waypointTorusGeometry.dispose();
      horizonHaloGeometry.dispose();
    };
  }, [
    bokehGeometry,
    shardGeometry,
    heroKnotGeometry,
    heroRingGeometry,
    globeGeometry,
    waypointTorusGeometry,
    horizonHaloGeometry,
  ]);

  const camTargetVec = useMemo(() => new THREE.Vector3(), []);
  const camLookVec = useMemo(() => new THREE.Vector3(), []);
  const camDesiredVec = useMemo(() => new THREE.Vector3(), []);
  const dummyObj = useMemo(() => new THREE.Object3D(), []);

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
    const standalone = isStandaloneRef.current;
    const desiredHex =
      idx === 0 && lens !== "all" ? LENS_COLOR_MAP[lens] : CHAPTER_REGISTRY[idx]?.accent ?? "#38bdf8";

    targetColorRef.current.set(desiredHex);
    currentColorRef.current.lerp(targetColorRef.current, Math.min(1, delta * 3.2));

    const localScroll = Math.min(1, Math.max(0, scrollProgressRef.current));

    let curveProgress = localScroll;
    if (standalone) {
      const centerT = idx / (CHAPTER_REGISTRY.length - 1);
      const span = 0.15;
      curveProgress = Math.min(1, Math.max(0, centerT - span * 0.45 + localScroll * span));
    }

    cameraCurve.getPointAt(curveProgress, camTargetVec);
    cameraCurve.getPointAt(Math.min(1, curveProgress + 0.07), camLookVec);

    const pointerStrength = idx === 8 ? 0.09 : 0.36;
    camDesiredVec.set(
      camTargetVec.x + pointerRef.current.x * pointerStrength,
      camTargetVec.y + pointerRef.current.y * pointerStrength * 0.55,
      camTargetVec.z
    );
    state.camera.position.lerp(camDesiredVec, Math.min(1, delta * 2.6));
    state.camera.lookAt(camLookVec.x * 0.45, camLookVec.y * 0.45, camLookVec.z - 2.6);

    const t = state.clock.elapsedTime;

    if (bokehMaterialRef.current) {
      bokehMaterialRef.current.uniforms.uTime.value = t;
      bokehMaterialRef.current.uniforms.uScroll.value = curveProgress;
      bokehMaterialRef.current.uniforms.uColor.value.copy(currentColorRef.current);
    }

    if (shardInstancesRef.current) {
      for (let i = 0; i < shardCount; i++) {
        const s = shardData[i];
        dummyObj.position.set(
          s.x + Math.sin(t * s.speed + i) * 0.16,
          s.y + Math.cos(t * s.speed + i) * 0.14,
          s.z
        );
        dummyObj.rotation.set(t * s.speed * 0.6, t * s.speed * 0.8, i * 0.5);
        dummyObj.updateMatrix();
        shardInstancesRef.current.setMatrixAt(i, dummyObj.matrix);
      }
      shardInstancesRef.current.instanceMatrix.needsUpdate = true;
      const mat = shardInstancesRef.current.material as THREE.MeshBasicMaterial;
      mat.color.copy(currentColorRef.current);
    }

    if (heroSculptureRef.current) {
      heroSculptureRef.current.rotation.y = t * 0.14 + pointerRef.current.x * 0.42;
      heroSculptureRef.current.rotation.x = Math.sin(t * 0.22) * 0.16 + pointerRef.current.y * 0.26;
      const targetScale = lens === "all" ? 1 : 1.09;
      heroSculptureRef.current.scale.setScalar(
        THREE.MathUtils.lerp(heroSculptureRef.current.scale.x, targetScale, Math.min(1, delta * 3))
      );
      heroSculptureRef.current.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        if (mat?.color) mat.color.copy(currentColorRef.current);
      });
    }

    if (osintGlobeRef.current) {
      osintGlobeRef.current.rotation.y = t * 0.24;
      osintGlobeRef.current.rotation.z = Math.sin(t * 0.18) * 0.12;
      const mcaProximity = idx === 6 ? 0.38 : idx === 5 || idx === 7 ? 0.12 : 0.04;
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
        child.rotation.z = t * 0.14 * (i % 2 === 0 ? 1 : -1);
      });
    }

    if (horizonGateRef.current) {
      horizonGateRef.current.rotation.z = t * 0.1;
      horizonGateRef.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.3) * 0.08;
    }
  });

  return (
    <>
      {/* GPU Shader Bokeh Lattice */}
      <points ref={bokehPointsRef} geometry={bokehGeometry}>
        <shaderMaterial
          ref={bokehMaterialRef}
          uniforms={bokehUniforms}
          vertexShader={BOKEH_VERTEX_SHADER}
          fragmentShader={BOKEH_FRAGMENT_SHADER}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Instanced Floating Geometric Shards */}
      <instancedMesh ref={shardInstancesRef} args={[shardGeometry, undefined, shardCount]}>
        <meshBasicMaterial wireframe transparent opacity={0.18} />
      </instancedMesh>

      {/* Prologue Sculptural Wireframe TorusKnot + Orbital Halo */}
      <group ref={heroSculptureRef} position={[0, 0.05, 4.9]}>
        <mesh geometry={heroKnotGeometry}>
          <meshBasicMaterial wireframe transparent opacity={0.13} />
        </mesh>
        <mesh geometry={heroRingGeometry} rotation={[Math.PI * 0.38, 0.22, 0]}>
          <meshBasicMaterial transparent opacity={0.24} />
        </mesh>
      </group>

      {/* Chapter 06 MCA Decorative Wireframe OSINT Globe */}
      <group ref={osintGlobeRef} position={[1.4, -0.2, -7.8]}>
        <mesh geometry={globeGeometry}>
          <meshBasicMaterial color="#00ff9c" wireframe transparent opacity={0.08} />
        </mesh>
        <mesh geometry={heroRingGeometry} rotation={[Math.PI * 0.48, 0.2, 0]} scale={0.85}>
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.16} />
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
            <meshBasicMaterial color={ring.accent} transparent opacity={0.16} />
          </mesh>
        ))}
      </group>

      {/* Chapter 09 Future Horizon Convergence Gate */}
      <group ref={horizonGateRef} position={[0, 0.7, -15.4]}>
        <mesh geometry={horizonHaloGeometry}>
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.28} />
        </mesh>
        <mesh geometry={horizonHaloGeometry} scale={0.68} rotation={[0.4, 0.2, 0]}>
          <meshBasicMaterial color="#f472b6" transparent opacity={0.22} />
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
    isStandaloneRef,
    pointerRef,
    activeChapter,
  } = useJourney();
  const [mountedAfterPaint, setMountedAfterPaint] = useState(false);
  const [particleCount, setParticleCount] = useState(560);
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
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 transition-colors duration-500"
        style={{
          background:
            "radial-gradient(circle at 80% 16%, var(--chapter-bg-tint), transparent 56%), radial-gradient(circle at 18% 84%, var(--chapter-bg-tint), transparent 54%)",
        }}
      />

      {mountedAfterPaint && enable3D && (
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 opacity-95">
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.2, 9.2], fov: 44, near: 0.1, far: 65 }}
            gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
          >
            <PerformanceMonitor
              onDecline={() => setParticleCount(220)}
              onIncline={() => setParticleCount(560)}
            />
            <JourneyWorldRig
              scrollProgressRef={scrollProgressRef}
              activeIndexRef={activeIndexRef}
              activeLensRef={activeLensRef}
              isStandaloneRef={isStandaloneRef}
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
