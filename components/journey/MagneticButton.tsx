"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useJourney } from "@/components/journey/JourneyContext";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  download?: boolean;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  download,
  ariaLabel,
  style,
}: MagneticButtonProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const disabled = reducedMotion || skipAnimations;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.2,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.2,
    });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={disabled ? { x: 0, y: 0 } : offset}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.5 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          download={download}
          aria-label={ariaLabel}
          style={style}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          style={style}
          className={className}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}

