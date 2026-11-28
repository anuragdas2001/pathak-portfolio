"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useJourney } from "@/components/journey/JourneyContext";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  ariaLabel?: string;
  download?: boolean;
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  ariaLabel,
  download,
}: MagneticButtonProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || skipAnimations || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.16, y: dy * 0.16 });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const content = href ? (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      download={download}
      className={className}
    >
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className={className}>
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={reducedMotion || skipAnimations ? { x: 0, y: 0 } : offset}
      transition={{ type: "spring", stiffness: 320, damping: 20, mass: 0.4 }}
      className="inline-flex"
    >
      {content}
    </motion.div>
  );
}

