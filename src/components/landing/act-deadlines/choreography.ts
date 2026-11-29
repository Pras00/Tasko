import { css, easedRange, lerp } from "@/lib/scroll/math"
import type { StageVars } from "@/lib/scroll/engine"

/**
 * Act 4 — Expanding Dark Circle Portal + Kinetic Marquee + Morning Focus Queue (runway-deadlines: 330svh)
 *
 * Phase A (0.00 -> 0.36): Dark stage (#0F0F16) expands dramatically via clip-path: circle(14% -> 100%)
 *                         from the center of the Crisp White canvas.
 * Phase B (0.20 -> 0.56): Morning Focus Queue glides upward into center stage while the background
 *                         kinetic word band slides laterally across the dark canvas.
 * Phase C (0.56 -> 1.00): Comfortable dwell plateau for filtering & marking morning tasks done.
 */
export function deadlinesChoreography(p: number): StageVars {
  const portal = easedRange(p, 0.0, 0.36)
  const cardIn = easedRange(p, 0.2, 0.46)
  const marqX = lerp(8, -14, p)

  const radius = lerp(14, 105, portal)

  return {
    "--p": css(p),
    "--portal-clip": `circle(${css(radius, 1)}% at 50% 50%)`,
    "--d-card-o": css(cardIn),
    "--d-card-y": `${css(lerp(2.2, 0, cardIn), 2)}rem`,
    "--d-card-s": css(lerp(0.94, 1, cardIn), 4),
    "--d-marq-x": `${css(marqX, 2)}vw`,
  }
}
