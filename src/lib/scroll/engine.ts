"use client"

import { clamp } from "./math"

export type StageVars = Readonly<Record<`--${string}`, string>>
export type StageChoreography = (progress: number) => StageVars

export type RoomSurface = "dark" | "light"

interface StageBinding {
  readonly id: string
  readonly surface: RoomSurface
  readonly activeAtProgress: number
  readonly el: HTMLElement
  readonly damping: number
  readonly choreography: StageChoreography
  readonly applied: Map<string, string>
  target: number
  value: number
}

export interface ActiveActSnapshot {
  readonly id: string
  readonly surface: RoomSurface
  readonly scrolled: boolean
}

const REST_THRESHOLD = 0.0003
// Softer, unhurried damping (7.5 instead of 11.5) so scroll animations glide gently without snapping
const DEFAULT_DAMPING = 7.5

const bindings = new Set<StageBinding>()
const actListeners = new Set<(snapshot: ActiveActSnapshot) => void>()
const tourListeners = new Set<(active: boolean) => void>()

let currentSnapshot: ActiveActSnapshot = {
  id: "overview",
  surface: "light",
  scrolled: false,
}

let frameHandle: number | null = null
let lastTimestamp = 0
let motionQuery: MediaQueryList | null = null
let listening = false

// 15-Second Guided Calm Tour state (WEFLASH Studio inspired hospitality)
let tourFrameHandle: number | null = null
let tourActive = false

function prefersReducedMotion(): boolean {
  if (motionQuery === null && typeof window !== "undefined") {
    motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
  }
  return motionQuery?.matches ?? false
}

function apply(binding: StageBinding): void {
  const vars = binding.choreography(binding.value)
  for (const [key, raw] of Object.entries(vars)) {
    if (binding.applied.get(key) === raw) continue
    binding.el.style.setProperty(key, raw)
    binding.applied.set(key, raw)
  }
  for (const key of binding.applied.keys()) {
    if (!(key in vars)) {
      binding.el.style.removeProperty(key)
      binding.applied.delete(key)
    }
  }
}

function notifyActChange(next: ActiveActSnapshot): void {
  if (
    next.id === currentSnapshot.id &&
    next.surface === currentSnapshot.surface &&
    next.scrolled === currentSnapshot.scrolled
  ) {
    return
  }
  currentSnapshot = next
  for (const listener of actListeners) {
    listener(next)
  }
}

function notifyTourChange(active: boolean): void {
  tourActive = active
  for (const listener of tourListeners) {
    listener(active)
  }
}

function schedule(): void {
  if (frameHandle !== null) return
  frameHandle = window.requestAnimationFrame(tick)
}

function resolveActiveSnapshot(
  reads: Array<{ binding: StageBinding; top: number; bottom: number; height: number }>,
  viewportHeight: number
): ActiveActSnapshot {
  const probeY = viewportHeight * 0.38
  let active: StageBinding | null = null

  for (const read of reads) {
    if (
      read.top <= probeY &&
      read.bottom >= probeY &&
      read.binding.value >= read.binding.activeAtProgress
    ) {
      active = read.binding
    }
  }

  if (!active && reads.length > 0) {
    let closest = reads[0]
    let minDist = Math.abs((reads[0]?.top ?? 0) - probeY)
    for (let i = 1; i < reads.length; i++) {
      const candidate = reads[i]
      if (!candidate) continue
      const dist = Math.abs(candidate.top - probeY)
      if (dist < minDist) {
        minDist = dist
        closest = candidate
      }
    }
    active = closest?.binding ?? null
  }

  return {
    id: active?.id ?? "overview",
    surface: active?.surface ?? "light",
    scrolled: window.scrollY > 24,
  }
}

function tick(timestamp: number): void {
  frameHandle = null
  const dt =
    lastTimestamp === 0
      ? 1 / 60
      : Math.min(0.05, (timestamp - lastTimestamp) / 1000)
  lastTimestamp = timestamp
  const reduced = prefersReducedMotion()
  const viewportHeight = window.innerHeight

  const reads: Array<{
    binding: StageBinding
    top: number
    bottom: number
    height: number
  }> = []
  for (const binding of bindings) {
    const rect = binding.el.getBoundingClientRect()
    reads.push({
      binding,
      top: rect.top,
      bottom: rect.bottom,
      height: binding.el.offsetHeight,
    })
  }

  let moving = false
  for (const read of reads) {
    const scrollable = Math.max(1, read.height - viewportHeight)
    const target = clamp(-read.top / scrollable, 0, 1)
    read.binding.target = target

    const delta = target - read.binding.value
    if (reduced || Math.abs(delta) < REST_THRESHOLD) {
      read.binding.value = target
      continue
    }
    read.binding.value += delta * (1 - Math.exp(-read.binding.damping * dt))
    moving = true
  }

  for (const read of reads) {
    apply(read.binding)
  }

  notifyActChange(resolveActiveSnapshot(reads, viewportHeight))

  if (moving) schedule()
  else lastTimestamp = 0
}

export function registerStage(
  el: HTMLElement,
  choreography: StageChoreography,
  options: {
    id: string
    surface: RoomSurface
    damping?: number
    activeAtProgress?: number
  }
): () => void {
  const binding: StageBinding = {
    id: options.id,
    surface: options.surface,
    activeAtProgress: options.activeAtProgress ?? 0,
    el,
    damping: options.damping ?? DEFAULT_DAMPING,
    choreography,
    applied: new Map<string, string>(),
    target: 0,
    value: 0,
  }
  bindings.add(binding)

  if (!listening) {
    listening = true
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule, { passive: true })
  }

  const rect = el.getBoundingClientRect()
  const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
  binding.value = binding.target = clamp(-rect.top / scrollable, 0, 1)
  if (!prefersReducedMotion()) {
    apply(binding)
  }
  schedule()

  return () => {
    bindings.delete(binding)
    binding.applied.clear()
    if (bindings.size === 0 && listening) {
      listening = false
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      if (frameHandle !== null) {
        window.cancelAnimationFrame(frameHandle)
        frameHandle = null
      }
      lastTimestamp = 0
    }
  }
}

export function subscribeActiveAct(
  listener: (snapshot: ActiveActSnapshot) => void
): () => void {
  actListeners.add(listener)
  listener(currentSnapshot)
  return () => {
    actListeners.delete(listener)
  }
}

export function subscribeTourState(
  listener: (active: boolean) => void
): () => void {
  tourListeners.add(listener)
  listener(tourActive)
  return () => {
    tourListeners.delete(listener)
  }
}

export function stopCalmTour(): void {
  if (typeof window === "undefined") return
  if (tourFrameHandle !== null) {
    window.cancelAnimationFrame(tourFrameHandle)
    tourFrameHandle = null
  }
  window.removeEventListener("wheel", stopCalmTour)
  window.removeEventListener("touchstart", stopCalmTour)
  window.removeEventListener("keydown", stopCalmTour)
  if (tourActive) {
    notifyTourChange(false)
  }
}

/**
 * Starts a gentle 15-second self-guided scroll tour down the page.
 * Automatically stops the moment the user scrolls, touches, or presses a key.
 */
export function toggleCalmTour(durationMs = 15000): void {
  if (typeof window === "undefined") return
  if (tourActive) {
    stopCalmTour()
    return
  }

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  )
  if (maxScroll <= 0) return

  // If already near the bottom, start from top
  if (window.scrollY > maxScroll * 0.88) {
    window.scrollTo({ top: 0, behavior: "auto" })
  }

  const startY = window.scrollY
  const remainingRatio = Math.max(0.25, 1 - startY / maxScroll)
  const effectiveDuration = durationMs * remainingRatio
  let startTime: number | null = null

  notifyTourChange(true)

  window.addEventListener("wheel", stopCalmTour, { passive: true })
  window.addEventListener("touchstart", stopCalmTour, { passive: true })
  window.addEventListener("keydown", stopCalmTour, { passive: true })

  const step = (now: number) => {
    if (!tourActive) return
    if (startTime === null) startTime = now
    const elapsed = now - startTime
    const t = clamp(elapsed / effectiveDuration, 0, 1)
    // Gentle cosine ease-in-out
    const eased = 0.5 - 0.5 * Math.cos(t * Math.PI)
    const nextY = startY + (maxScroll - startY) * eased
    window.scrollTo(0, nextY)

    if (t < 1) {
      tourFrameHandle = window.requestAnimationFrame(step)
    } else {
      stopCalmTour()
    }
  }

  tourFrameHandle = window.requestAnimationFrame(step)
}

export function scrollToChapter(id: string): void {
  if (typeof window === "undefined") return
  stopCalmTour()
  const target = document.getElementById(id)
  if (!target) return
  const reduced = prefersReducedMotion()
  target.scrollIntoView({
    behavior: reduced ? "auto" : "smooth",
    block: "start",
  })
}
