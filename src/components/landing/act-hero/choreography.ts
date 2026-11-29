import { css, easedRange, lerp } from "@/lib/scroll/math"
import type { StageVars } from "@/lib/scroll/engine"

/**
 * Act 1 — Staggered Monumental Typography + 3D Card Fan Explosion (runway-hero: 310svh)
 *
 * Phase A (0.00 -> 0.14): Dwell 1 — Bold staggered headline, tight 3D stacked card fan, and primary CTAs.
 * Phase B (0.14 -> 0.64): Dramatic Scrollytelling —
 *   - Top headline line glides left (-18vw), bottom line glides right (+18vw), center line recedes.
 *   - Bottom intro HUD clears cleanly (0.10 -> 0.24).
 *   - The 4 vibrant cards explode outward from a tight tilted center stack into a full-width 4-column
 *     row with 3D perspective un-tilt (rotateY & rotateZ -> 0deg) and lift into center viewport!
 * Phase C (0.64 -> 1.00): Dwell 2 — All 4 vibrant cards lock stationary with a calm reveal caption
 *   above them so visitors can inspect and tick off cards before Act 2.
 */
export function heroChoreography(p: number): StageVars {
  const hudOut = easedRange(p, 0.08, 0.22)
  const split = easedRange(p, 0.14, 0.56)
  const explode = easedRange(p, 0.14, 0.64)
  const captionIn = easedRange(p, 0.54, 0.7)

  const fan = 1 - explode

  // Headline split vectors
  const line1X = lerp(0, -18, split)
  const line3X = lerp(0, 18, split)
  const typeO = 1 - easedRange(p, 0.28, 0.56)
  const typeS = lerp(1, 0.9, split)

  // Card deck lifts from lower-third up to viewport center while un-stacking & un-tilting in 3D
  const deckY = lerp(0, -14, explode)
  const deckScale = lerp(0.9, 1.02, explode)

  // Outer & inner cards converge horizontally from a tight overlapping fan into their 4 natural grid columns
  const c0x = lerp(0, 72, fan)
  const c0y = lerp(0, 18, fan)
  const c0rz = lerp(0, -11, fan)
  const c0ry = lerp(0, 14, fan)

  const c1x = lerp(0, 22, fan)
  const c1y = lerp(0, -6, fan)
  const c1rz = lerp(0, -3.5, fan)
  const c1ry = lerp(0, 6, fan)

  const c2x = lerp(0, -22, fan)
  const c2y = lerp(0, -6, fan)
  const c2rz = lerp(0, 3.5, fan)
  const c2ry = lerp(0, -6, fan)

  const c3x = lerp(0, -72, fan)
  const c3y = lerp(0, 18, fan)
  const c3rz = lerp(0, 11, fan)
  const c3ry = lerp(0, -14, fan)

  return {
    "--p": css(p),
    "--h-fan": css(fan, 4),
    "--h-explode": css(explode, 4),
    "--h-hud-o": css(1 - hudOut),
    "--h-hud-y": `${css(lerp(0, 1.5, hudOut), 2)}rem`,
    "--h-l1-x": `${css(line1X, 2)}vw`,
    "--h-l3-x": `${css(line3X, 2)}vw`,
    "--h-type-o": css(typeO),
    "--h-type-s": css(typeS, 4),
    "--h-deck-y": `${css(deckY, 2)}svh`,
    "--h-deck-s": css(deckScale, 4),
    "--h-cap-o": css(captionIn),
    "--h-cap-y": `${css(lerp(1.5, 0, captionIn), 2)}rem`,
    "--hc0-x": `${css(c0x, 1)}%`,
    "--hc0-y": `${css(c0y, 1)}px`,
    "--hc0-rz": `${css(c0rz, 2)}deg`,
    "--hc0-ry": `${css(c0ry, 2)}deg`,
    "--hc1-x": `${css(c1x, 1)}%`,
    "--hc1-y": `${css(c1y, 1)}px`,
    "--hc1-rz": `${css(c1rz, 2)}deg`,
    "--hc1-ry": `${css(c1ry, 2)}deg`,
    "--hc2-x": `${css(c2x, 1)}%`,
    "--hc2-y": `${css(c2y, 1)}px`,
    "--hc2-rz": `${css(c2rz, 2)}deg`,
    "--hc2-ry": `${css(c2ry, 2)}deg`,
    "--hc3-x": `${css(c3x, 1)}%`,
    "--hc3-y": `${css(c3y, 1)}px`,
    "--hc3-rz": `${css(c3rz, 2)}deg`,
    "--hc3-ry": `${css(c3ry, 2)}deg`,
  }
}
