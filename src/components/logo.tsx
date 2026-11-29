"use client"

import * as React from "react"

export interface TaskoMarkProps {
  className?: string
  /**
   * "ink"  = Deep Ink squircle + crisp white monogram (for light backgrounds)
   * "light" = Crisp white squircle + Deep Ink monogram (for dark backgrounds)
   * "auto" = Adapts automatically to light/dark app theme
   */
  tone?: "ink" | "light" | "auto"
}

/**
 * Iconic geometric "T" + Coral Completion Dot brand mark for Tasko.
 * Matches src/app/icon.svg identically across navbar, footer, auth, and favicon.
 */
export function TaskoMark({
  className = "h-7 w-7",
  tone = "auto",
}: TaskoMarkProps) {
  const containerClass =
    tone === "light"
      ? "fill-joy-white"
      : tone === "ink"
        ? "fill-joy-ink"
        : "fill-joy-ink dark:fill-joy-white"

  const stemClass =
    tone === "light"
      ? "fill-joy-ink"
      : tone === "ink"
        ? "fill-joy-white"
        : "fill-joy-white dark:fill-joy-ink"

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        width="64"
        height="64"
        rx="18"
        className={`transition-colors duration-300 ${containerClass}`}
      />
      <path
        d="M19 16H31.5A5 5 0 0 1 36.5 21V43.5A5 5 0 0 1 26.5 43.5V29A3 3 0 0 0 23.5 26H19A5 5 0 0 1 19 16Z"
        className={`transition-colors duration-300 ${stemClass}`}
      />
      <circle cx="45.5" cy="21" r="5" className="fill-joy-coral" />
    </svg>
  )
}

interface LogoProps {
  showText?: boolean
  className?: string
  size?: "sm" | "md" | "lg"
  tone?: "ink" | "light" | "auto"
}

/**
 * Unified Tasko brand lockup (TaskoMark + typographic wordmark) across app surfaces.
 */
export function Logo({
  showText = true,
  className = "",
  size = "md",
  tone = "auto",
}: LogoProps) {
  const markSizes = {
    sm: "h-6 w-6",
    md: "h-7 w-7",
    lg: "h-9 w-9",
  }

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none group ${className}`}
    >
      <TaskoMark
        tone={tone}
        className={`transition-transform duration-200 group-hover:scale-105 ${markSizes[size]}`}
      />

      {showText && (
        <span
          className={`font-heading font-extrabold tracking-tight text-foreground ${textSizes[size]}`}
        >
          tasko<span className="text-joy-coral">.</span>
        </span>
      )}
    </div>
  )
}
