"use client";

import { motion, useReducedMotion } from "framer-motion";

type CoveMarkProps = {
  /** Outer tile size in pixels. */
  size?: number;
  /** Draw the mark in on mount. */
  animated?: boolean;
  /** Accessible name. Omit when the mark is decorative beside a text label. */
  label?: string;
  /** Native tooltip text. */
  title?: string;
  className?: string;
};

/**
 * Cove logomark: a sheltered, C-shaped bay with a small dot resting in the
 * opening — the next thing to do.
 */
export default function CoveMark({
  size = 28,
  animated = false,
  label,
  title,
  className = "",
}: CoveMarkProps) {
  const reduce = useReducedMotion();
  const draw = animated && !reduce;
  const glyph = Math.round(size * 0.66);

  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const drawProps = (delay: number) =>
    draw
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 0.55, delay, ease: "easeOut" as const },
        }
      : { initial: false as const };

  return (
    <span
      className={`brand-mark ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.29),
      }}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      title={title}
    >
      <svg
        width={glyph}
        height={glyph}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M16.52 6.61a7.03 7.03 0 1 0 0 10.78"
          {...stroke}
          {...drawProps(0)}
        />
        <motion.circle
          cx="16.97"
          cy="12"
          r="1.22"
          fill="currentColor"
          initial={draw ? { scale: 0, opacity: 0 } : false}
          animate={draw ? { scale: 1, opacity: 1 } : undefined}
          transition={
            draw
              ? { duration: 0.3, delay: 0.34, ease: "backOut" }
              : undefined
          }
          style={{ transformOrigin: "16.97px 12px" }}
        />
      </svg>
    </span>
  );
}
