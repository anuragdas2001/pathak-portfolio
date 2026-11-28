"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import type { ProfileData } from "@/data/types";
import { useMotionPreference } from "@/components/shell/MotionPreferenceContext";
import { PageTurnSentinel } from "@/components/chapter/PageTurnSentinel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HeroAmbientScene = dynamic(
  () => import("@/components/three/HeroAmbientScene").then((m) => m.HeroAmbientScene),
  { ssr: false }
);

interface HomeViewProps {
  profile: ProfileData;
}

export function HomeView({ profile }: HomeViewProps) {
  const { reducedMotion } = useMotionPreference();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const layers = heroRef.current?.querySelectorAll<HTMLElement>("[data-hero-parallax]");
        layers?.forEach((layer) => {
          const y = Number(layer.dataset.heroParallax ?? "-28");
          gsap.to(layer, {
            y,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX / rect.width - 0.5) * 2;
    const ny = (e.clientY / rect.height - 0.5) * 2;
    setMouseOffset({
      x: Math.max(-12, Math.min(12, nx * 10)),
      y: Math.max(-12, Math.min(12, ny * 8)),
    });
  };

  return (
    <div className="w-full">
      {/* 1. Full-Screen Hero */}
      <section
        ref={heroRef}
        aria-labelledby="home-heading"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
        className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden flex flex-col justify-between"
      >
        {/* Background layer: calm Three.js scene + static fallback */}
        <HeroAmbientScene accentColor="#e8e6e1" variant="home" />

        {/* Subtle geometric depth layer (desktop mouse parallax <= 12px) */}
        <motion.div
          aria-hidden="true"
          data-hero-parallax="-36"
          animate={reducedMotion ? { x: 0, y: 0 } : { x: mouseOffset.x * 0.6, y: mouseOffset.y * 0.6 }}
          transition={{ type: "spring", stiffness: 120, damping: 24 }}
          className="hidden md:block absolute right-[10%] top-[18%] pointer-events-none opacity-[0.07]"
        >
          <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
            <circle cx="170" cy="170" r="145" stroke="#e8e6e1" strokeWidth="1" />
            <circle cx="170" cy="170" r="95" stroke="#e8e6e1" strokeWidth="0.8" strokeDasharray="4 6" />
          </svg>
        </motion.div>

        <div className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-10 py-12 sm:py-16 flex-1 flex flex-col justify-between gap-12">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-4 font-mono text-xs text-[var(--muted)]">
            <span>{profile.location}</span>
            <span>00 / 09 · The Journey</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto py-8">
            <div data-hero-parallax="-18" className="lg:col-span-8 space-y-6">
              <h1
                id="home-heading"
                className="font-serif text-[clamp(3.25rem,8.5vw,7rem)] font-normal tracking-tight leading-[0.96] text-[var(--text)]"
              >
                {profile.name}
              </h1>

              <p className="text-lg sm:text-2xl text-[var(--text)]/90 max-w-[54ch] leading-relaxed font-normal">
                {profile.oneLineStory}
              </p>
            </div>

            {profile.cutoutPortraitPath && (
              <motion.div
                data-hero-parallax="-32"
                animate={reducedMotion ? { x: 0, y: 0 } : { x: mouseOffset.x, y: mouseOffset.y }}
                transition={{ type: "spring", stiffness: 150, damping: 24 }}
                className="lg:col-span-4 relative h-72 sm:h-80 w-full max-w-[260px] mx-auto"
              >
                <Image
                  src={profile.cutoutPortraitPath}
                  alt={`${profile.name} portrait`}
                  fill
                  priority
                  sizes="260px"
                  className="object-contain"
                />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Scroll down to open Chapter 01 like turning the first page */}
      <section
        id="journey-index"
        aria-label="Continue to first chapter"
        className="max-w-6xl mx-auto px-6 sm:px-10 py-16 sm:py-24 border-t border-[var(--line)]"
      >
        <PageTurnSentinel
          nextPath="/school"
          nextNumber="01"
          nextTitle="School"
          nextAccent="#d9b46a"
        />
      </section>
    </div>
  );
}
