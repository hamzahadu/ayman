"use client";

import React, { useId } from "react";

/**
 * Ultra-refined 2026 Architectural Moroccan Zellige Vector Line Pattern.
 * Pure geometric 8-point Khatam star & octagonal tessellation hairlines —
 * zero raster imagery, designed like modern Moroccan haute-architecture.
 */
export function ZelligeLinePattern({
  className = "",
  opacity = 0.08,
  strokeColor = "currentColor",
  size = 96,
}: {
  className?: string;
  opacity?: number;
  strokeColor?: string;
  size?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const patternId = `zellige-line-${uid}`;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      width="100%"
      height="100%"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
          viewBox="0 0 96 96"
        >
          {/* Outer octagonal architectural grid */}
          <path
            d="M 28 0 L 68 0 L 96 28 L 96 68 L 68 96 L 28 96 L 0 68 L 0 28 Z"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.65"
          />
          {/* Inner Moroccan 8-point Khatam star (two rotated squares) */}
          <rect
            x="26"
            y="26"
            width="44"
            height="44"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.65"
          />
          <rect
            x="26"
            y="26"
            width="44"
            height="44"
            transform="rotate(45 48 48)"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.65"
          />
          {/* Center micro rosette diamond */}
          <polygon
            points="48,37 59,48 48,59 37,48"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.55"
          />
          {/* Corner interlocking Zellige bridges */}
          <path
            d="M 0 0 L 17 17 M 96 0 L 79 17 M 96 96 L 79 79 M 0 96 L 17 79"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.55"
          />
          <path
            d="M 48 0 L 48 17 M 96 48 L 79 48 M 48 96 L 48 79 M 0 48 L 17 48"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.45"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Minimalist horizontal Zellige architectural hairline divider
 * with a crisp geometric 8-point Moroccan star center mark.
 */
export function ZelligeHairlineDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full flex items-center justify-center gap-4 ${className}`}
    >
      <div className="h-[1px] flex-1" style={{ backgroundColor: "var(--theme-border)" }} />
      <svg
        width="44"
        height="18"
        viewBox="0 0 44 18"
        fill="none"
        className="shrink-0"
        style={{ color: "var(--theme-accent)" }}
      >
        {/* Left flanking diamond */}
        <polygon points="4,9 8,6 12,9 8,12" stroke="currentColor" strokeWidth="0.85" />
        {/* Center 8-point Moroccan Khatam star */}
        <rect x="17" y="4" width="10" height="10" stroke="currentColor" strokeWidth="0.9" />
        <rect
          x="17"
          y="4"
          width="10"
          height="10"
          transform="rotate(45 22 9)"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="22" cy="9" r="1.4" fill="currentColor" />
        {/* Right flanking diamond */}
        <polygon points="32,9 36,6 40,9 36,12" stroke="currentColor" strokeWidth="0.85" />
      </svg>
      <div className="h-[1px] flex-1" style={{ backgroundColor: "var(--theme-border)" }} />
    </div>
  );
}

/**
 * Subtle geometric Zellige top ribbon (thin architectural line frieze).
 */
export function ZelligeLineRibbon({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const pid = `zellige-ribbon-${uid}`;

  return (
    <div aria-hidden="true" className={`w-full overflow-hidden h-[14px] ${className}`}>
      <svg width="100%" height="14" className="block" style={{ color: "var(--theme-accent)" }}>
        <defs>
          <pattern id={pid} width="28" height="14" patternUnits="userSpaceOnUse">
            <path
              d="M 0 7 L 7 1 L 14 7 L 21 13 L 28 7 M 0 7 L 7 13 L 14 7 L 21 1 L 28 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.65"
              opacity="0.32"
            />
            <circle cx="14" cy="7" r="1" fill="currentColor" opacity="0.45" />
          </pattern>
        </defs>
        <rect width="100%" height="14" fill={`url(#${pid})`} />
      </svg>
    </div>
  );
}

/**
 * Minimal 8-point Moroccan Zellige Star Emblem for eyebrows & cards.
 */
export function ZelligeStarMark({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="5" y="5" width="14" height="14" stroke="currentColor" strokeWidth="1.2" />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        transform="rotate(45 12 12)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    </svg>
  );
}
