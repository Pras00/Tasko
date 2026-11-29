"use client"

import { useEffect, type RefObject } from "react"
import {
  registerStage,
  type RoomSurface,
  type StageChoreography,
} from "@/lib/scroll/engine"

export function useStage(
  ref: RefObject<HTMLElement | null>,
  choreography: StageChoreography,
  options: {
    id: string
    surface: RoomSurface
    damping?: number
    activeAtProgress?: number
  }
): void {
  const { id, surface, damping, activeAtProgress } = options
  useEffect(() => {
    const el = ref.current
    if (el === null) return
    return registerStage(el, choreography, {
      id,
      surface,
      damping,
      activeAtProgress,
    })
  }, [ref, choreography, id, surface, damping, activeAtProgress])
}
