import { css, easedRange, lerp } from "@/lib/scroll/math"
import type { StageVars } from "@/lib/scroll/engine"

/**
 * Act 3 — Snapa-Style Scroll-Stepped Physical Card Stack Peel (runway-teams: 410svh)
 *
 * 4 sequential chapters driven purely by scroll progress (zero React setState per frame):
 * - Card 0 (Coral): Present at p = 0; scales back slightly as Cards 1, 2, 3 peel up over it.
 * - Card 1 (Cobalt): Peels up smoothly from 115% -> 0% over [0.20, 0.38], dwells [0.38, 0.50].
 * - Card 2 (Marigold): Peels up smoothly from 115% -> 0% over [0.50, 0.68], dwells [0.68, 0.78].
 * - Card 3 (Emerald): Peels up smoothly from 115% -> 0% over [0.76, 0.92], dwells [0.92, 1.00].
 *
 * Also drives left-column active-step opacity & indicator widths in perfect lockstep!
 */
export function teamsChoreography(p: number): StageVars {
  const t1 = easedRange(p, 0.2, 0.38)
  const t2 = easedRange(p, 0.5, 0.68)
  const t3 = easedRange(p, 0.76, 0.92)

  // Stack depth recoil for underlying cards (physical card stack illusion)
  const c0Scale = 1 - t1 * 0.05 - t2 * 0.04 - t3 * 0.03
  const c0Y = -t1 * 12 - t2 * 10 - t3 * 8
  const c0Rot = -t1 * 1.5 - t2 * 1.2

  const c1Scale = 1 - t2 * 0.05 - t3 * 0.04
  const c1Y = lerp(114, 0, t1)
  const c1Shift = -t2 * 12 - t3 * 10
  const c1Rot = lerp(1.5, 0, t1) + t2 * 1.4

  // Single Next-Card Teaser: Card 2 stays hidden (150%) until Card 1 rises, then glides to 114% teaser
  const c2Scale = 1 - t3 * 0.05
  const c2Y = lerp(150, 114, t1) - lerp(0, 114, t2)
  const c2Shift = -t3 * 12
  const c2Rot = lerp(-1.5, 0, t2) - t3 * 1.4

  // Card 3 stays hidden (150%) until Card 2 rises, then glides to 114% teaser
  const c3Y = lerp(150, 114, t2) - lerp(0, 114, t3)
  const c3Rot = lerp(1.5, 0, t3)

  // Active row emphasis on left side (1 when active, 0.35 when resting)
  const a0 = 1 - t1
  const a1 = t1 * (1 - t2)
  const a2 = t2 * (1 - t3)
  const a3 = t3

  return {
    "--p": css(p),
    "--s0-s": css(c0Scale, 4),
    "--s0-y": `${css(c0Y, 1)}px`,
    "--s0-r": `${css(c0Rot, 2)}deg`,
    "--s1-s": css(c1Scale, 4),
    "--s1-y": `${css(c1Y, 1)}%`,
    "--s1-shift": `${css(c1Shift, 1)}px`,
    "--s1-r": `${css(c1Rot, 2)}deg`,
    "--s2-s": css(c2Scale, 4),
    "--s2-y": `${css(c2Y, 1)}%`,
    "--s2-shift": `${css(c2Shift, 1)}px`,
    "--s2-r": `${css(c2Rot, 2)}deg`,
    "--s3-y": `${css(c3Y, 1)}%`,
    "--s3-r": `${css(c3Rot, 2)}deg`,
    "--a0": css(lerp(0.32, 1, a0)),
    "--a1": css(lerp(0.32, 1, a1)),
    "--a2": css(lerp(0.32, 1, a2)),
    "--a3": css(lerp(0.32, 1, a3)),
    "--bar0": css(a0),
    "--bar1": css(a1),
    "--bar2": css(a2),
    "--bar3": css(a3),
  }
}
