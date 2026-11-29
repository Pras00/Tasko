import { css, easedRange, lerp } from "@/lib/scroll/math"
import type { StageVars } from "@/lib/scroll/engine"

/**
 * Act 2 — Clip-Path Portal Expand -> Live Interactive Kanban Board (runway-board: 340svh)
 *
 * Phase A (0.00 -> 0.34): Framed board surface expands smoothly via clip-path inset(6% 7% round 40px) -> inset(0% round 28px)
 *                         while all 4 columns glide in from opposing vectors.
 * Phase B (0.34 -> 1.00): Generous 66% stationary dwell plateau for ticking checkmarks and moving tasks.
 */
export function boardChoreography(p: number): StageVars {
  const expand = easedRange(p, 0.0, 0.34)
  const rest = 1 - expand

  const insetY = lerp(5.5, 0, expand)
  const insetX = lerp(6.5, 0, expand)
  const radius = lerp(40, 24, expand)

  return {
    "--p": css(p),
    "--b-clip": `inset(${css(insetY, 2)}% ${css(insetX, 2)}% ${css(insetY, 2)}% ${css(insetX, 2)}% round ${css(radius, 1)}px)`,
    "--b-head-y": `${css(lerp(1.2, 0, expand), 2)}rem`,
    "--c0-y": `${css(lerp(0, 24, rest), 1)}px`,
    "--c0-r": `${css(lerp(0, -2.2, rest), 2)}deg`,
    "--c1-y": `${css(lerp(0, -18, rest), 1)}px`,
    "--c1-r": `${css(lerp(0, 1.8, rest), 2)}deg`,
    "--c2-y": `${css(lerp(0, 24, rest), 1)}px`,
    "--c2-r": `${css(lerp(0, -1.8, rest), 2)}deg`,
    "--c3-y": `${css(lerp(0, -18, rest), 1)}px`,
    "--c3-r": `${css(lerp(0, 2.2, rest), 2)}deg`,
  }
}
