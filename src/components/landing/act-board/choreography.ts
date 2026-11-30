import { css, easedRange, lerp } from "@/lib/scroll/math"
import type { StageVars } from "@/lib/scroll/engine"

/**
 * Act 2 — 3D Perspective Unfold + Staggered Column Cascade -> Live Drag-and-Drop Board (runway-board: 340svh)
 *
 * Phase A (0.00 -> 0.34):
 *   - Header rises cleanly out of an editorial mask (0.00 -> 0.22).
 *   - The entire Kanban surface unfolds forward from a 3D studio tilt
 *     (rotateX 15deg -> 0deg, scale 0.88 -> 1, translateY 7svh -> 0).
 *   - All 4 columns cascade upward sequentially (staggered 0.04 -> 0.34) with subtle scale settle.
 * Phase B (0.34 -> 1.00):
 *   - Generous 66% stationary dwell plateau where tasks playfully arc across columns via FLIP physics
 *     and visitors can drag & drop cards directly.
 */
export function boardChoreography(p: number): StageVars {
  const head = easedRange(p, 0.0, 0.22)
  const unfold = easedRange(p, 0.0, 0.3)

  const c0 = easedRange(p, 0.04, 0.24)
  const c1 = easedRange(p, 0.09, 0.28)
  const c2 = easedRange(p, 0.14, 0.32)
  const c3 = easedRange(p, 0.19, 0.36)

  return {
    "--p": css(p),
    "--b-head-y": `${css(lerp(105, 0, head), 1)}%`,
    "--b-head-o": css(lerp(0, 1, head)),
    "--b-y": `${css(lerp(7, 0, unfold), 2)}svh`,
    "--b-rx": `${css(lerp(15, 0, unfold), 2)}deg`,
    "--b-s": css(lerp(0.88, 1, unfold), 4),
    "--b-o": css(lerp(0.25, 1, unfold)),
    "--c0-y": `${css(lerp(32, 0, c0), 1)}px`,
    "--c0-s": css(lerp(0.95, 1, c0), 4),
    "--c0-o": css(lerp(0.15, 1, c0)),
    "--c1-y": `${css(lerp(32, 0, c1), 1)}px`,
    "--c1-s": css(lerp(0.95, 1, c1), 4),
    "--c1-o": css(lerp(0.15, 1, c1)),
    "--c2-y": `${css(lerp(32, 0, c2), 1)}px`,
    "--c2-s": css(lerp(0.95, 1, c2), 4),
    "--c2-o": css(lerp(0.15, 1, c2)),
    "--c3-y": `${css(lerp(32, 0, c3), 1)}px`,
    "--c3-s": css(lerp(0.95, 1, c3), 4),
    "--c3-o": css(lerp(0.15, 1, c3)),
  }
}
