"use client"

import * as React from "react"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GripVertical,
  RotateCcw,
} from "lucide-react"
import { useStage } from "@/hooks/use-stage"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { boardChoreography } from "./choreography"

export type DemoStatus = "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE"

export interface DemoTask {
  readonly id: string
  readonly tag: string
  readonly tagClass: string
  readonly title: string
  readonly owner: string
  readonly avatarClass: string
  readonly due: string
  readonly status: DemoStatus
}

export const BOARD_COLUMNS: ReadonlyArray<{
  id: DemoStatus
  label: string
  dot: string
  pillBg: string
  dropRing: string
  dropBg: string
}> = [
  {
    id: "TODO",
    label: "To Do",
    dot: "bg-joy-coral",
    pillBg: "bg-joy-coral-wash text-joy-coral-ink",
    dropRing: "ring-2 ring-joy-coral/60",
    dropBg: "bg-joy-coral-wash/60",
  },
  {
    id: "IN_PROGRESS",
    label: "Doing",
    dot: "bg-joy-cobalt",
    pillBg: "bg-joy-cobalt-wash text-joy-cobalt-ink",
    dropRing: "ring-2 ring-joy-cobalt/60",
    dropBg: "bg-joy-cobalt-wash/60",
  },
  {
    id: "IN_REVIEW",
    label: "Reviewing",
    dot: "bg-joy-marigold",
    pillBg: "bg-joy-marigold-wash text-joy-marigold-ink",
    dropRing: "ring-2 ring-joy-marigold/75",
    dropBg: "bg-joy-marigold-wash/60",
  },
  {
    id: "DONE",
    label: "Done",
    dot: "bg-joy-emerald",
    pillBg: "bg-joy-emerald-wash text-joy-emerald-ink",
    dropRing: "ring-2 ring-joy-emerald/60",
    dropBg: "bg-joy-emerald-wash/60",
  },
]

export const INITIAL_DEMO_TASKS: ReadonlyArray<DemoTask> = [
  {
    id: "t1",
    tag: "Team",
    tagClass: "bg-joy-coral-wash text-joy-coral-ink",
    title: "Plan Friday team lunch & menu picks",
    owner: "Maya",
    avatarClass: "bg-joy-coral text-joy-white",
    due: "Friday",
    status: "TODO",
  },
  {
    id: "t2",
    tag: "People",
    tagClass: "bg-joy-cobalt-wash text-joy-cobalt-ink",
    title: "Prepare welcome guide for new hires",
    owner: "Alex",
    avatarClass: "bg-joy-cobalt text-joy-white",
    due: "Thu",
    status: "TODO",
  },
  {
    id: "t3",
    tag: "Design",
    tagClass: "bg-joy-marigold-wash text-joy-marigold-ink",
    title: "Finish homepage hero & brand cards",
    owner: "Prasetyo",
    avatarClass: "bg-joy-marigold text-joy-ink",
    due: "Today",
    status: "IN_PROGRESS",
  },
  {
    id: "t4",
    tag: "Client",
    tagClass: "bg-joy-coral-wash text-joy-coral-ink",
    title: "Review Q2 proposal with Nadia",
    owner: "Sarah",
    avatarClass: "bg-joy-ink text-joy-white",
    due: "Tomorrow",
    status: "IN_REVIEW",
  },
  {
    id: "t5",
    tag: "Setup",
    tagClass: "bg-joy-emerald-wash text-joy-emerald-ink",
    title: "Invite everyone to shared workspace",
    owner: "Prasetyo",
    avatarClass: "bg-joy-emerald text-joy-white",
    due: "Done",
    status: "DONE",
  },
]

const STATUS_ORDER: DemoStatus[] = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"]

/**
 * 5 deterministic scroll-driven board states (Beat 0 -> Beat 4).
 * Feels organic across the whole board while rolling back 100% cleanly on upward scroll.
 */
const BEAT_STATUS_MAPS: ReadonlyArray<Record<string, DemoStatus>> = [
  // Beat 0: Initial board (20% complete)
  { t1: "TODO", t2: "TODO", t3: "IN_PROGRESS", t4: "IN_REVIEW", t5: "DONE" },
  // Beat 1: Sarah's Q2 proposal flies Reviewing -> Done (40%)
  { t1: "TODO", t2: "TODO", t3: "IN_PROGRESS", t4: "DONE", t5: "DONE" },
  // Beat 2: Maya's team lunch glides To Do -> Doing
  { t1: "IN_PROGRESS", t2: "TODO", t3: "IN_PROGRESS", t4: "DONE", t5: "DONE" },
  // Beat 3: Prasetyo's homepage hero arcs Doing -> Done (60%)
  { t1: "IN_PROGRESS", t2: "TODO", t3: "DONE", t4: "DONE", t5: "DONE" },
  // Beat 4: Alex's welcome guide glides To Do -> Reviewing
  { t1: "IN_PROGRESS", t2: "IN_REVIEW", t3: "DONE", t4: "DONE", t5: "DONE" },
]

const BEAT_CAPTIONS: ReadonlyArray<string> = [
  "Scroll to watch tasks move — or drag any card",
  "Sarah shipped Q2 proposal to Done",
  "Maya moved team lunch into Doing",
  "Prasetyo finished homepage hero cards",
  "Alex moved welcome guide to Reviewing",
]

function getBeatForProgress(p: number): number {
  if (p < 0.35) return 0
  if (p < 0.52) return 1
  if (p < 0.68) return 2
  if (p < 0.84) return 3
  return 4
}

function buildTasksForBeat(beat: number): DemoTask[] {
  const statusMap = BEAT_STATUS_MAPS[beat] ?? BEAT_STATUS_MAPS[0]!
  return INITIAL_DEMO_TASKS.map((task) => ({
    ...task,
    status: statusMap[task.id] ?? task.status,
  }))
}

const COLUMN_CASCADE_STYLE = [
  {
    transform: "translate3d(0, var(--c0-y, 32px), 0) scale(var(--c0-s, 0.95))",
    opacity: "var(--c0-o, 0.15)",
  },
  {
    transform: "translate3d(0, var(--c1-y, 32px), 0) scale(var(--c1-s, 0.95))",
    opacity: "var(--c1-o, 0.15)",
  },
  {
    transform: "translate3d(0, var(--c2-y, 32px), 0) scale(var(--c2-s, 0.95))",
    opacity: "var(--c2-o, 0.15)",
  },
  {
    transform: "translate3d(0, var(--c3-y, 32px), 0) scale(var(--c3-s, 0.95))",
    opacity: "var(--c3-o, 0.15)",
  },
] as const

export function BoardSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const cardRefs = React.useRef<Map<string, HTMLElement>>(new Map())
  const prevRectsRef = React.useRef<Map<string, DOMRect>>(new Map())
  const lastBeatRef = React.useRef<number>(0)
  const manualModeRef = React.useRef<boolean>(false)
  const dropTimerRef = React.useRef<number | null>(null)
  const celebrateTimerRef = React.useRef<number | null>(null)

  const reducedMotion = useReducedMotion()
  const [tasks, setTasks] = React.useState<DemoTask[]>(() =>
    buildTasksForBeat(0)
  )
  const [activeBeat, setActiveBeat] = React.useState<number>(0)
  const [manualMode, setManualMode] = React.useState<boolean>(false)
  const [mobileCol, setMobileCol] = React.useState<DemoStatus>("IN_PROGRESS")
  const [draggingId, setDraggingId] = React.useState<string | null>(null)
  const [dragOverCol, setDragOverCol] = React.useState<DemoStatus | null>(null)
  const [justDroppedCol, setJustDroppedCol] = React.useState<DemoStatus | null>(
    null
  )
  const [celebrateTaskId, setCelebrateTaskId] = React.useState<string | null>(
    null
  )

  React.useEffect(() => {
    return () => {
      if (dropTimerRef.current !== null) {
        window.clearTimeout(dropTimerRef.current)
      }
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current)
      }
    }
  }, [])

  const flashDropColumn = React.useCallback((status: DemoStatus) => {
    setJustDroppedCol(status)
    if (dropTimerRef.current !== null) {
      window.clearTimeout(dropTimerRef.current)
    }
    dropTimerRef.current = window.setTimeout(() => {
      setJustDroppedCol(null)
    }, 760)
  }, [])

  const triggerDoneCelebration = React.useCallback((taskId: string) => {
    setCelebrateTaskId(taskId)
    if (celebrateTimerRef.current !== null) {
      window.clearTimeout(celebrateTimerRef.current)
    }
    celebrateTimerRef.current = window.setTimeout(() => {
      setCelebrateTaskId(null)
    }, 760)
  }, [])

  const captureRects = React.useCallback(() => {
    const map = new Map<string, DOMRect>()
    cardRefs.current.forEach((node, id) => {
      map.set(id, node.getBoundingClientRect())
    })
    prevRectsRef.current = map
  }, [])

  // Scroll-driven choreography: 60fps CSS vars + discrete Beat 0..4 transitions (forward & rollback)
  const choreographyWithBeats = React.useCallback(
    (p: number) => {
      const nextBeat = getBeatForProgress(p)
      if (nextBeat !== lastBeatRef.current) {
        const prevBeat = lastBeatRef.current
        lastBeatRef.current = nextBeat

        if (!manualModeRef.current) {
          const prevMap = BEAT_STATUS_MAPS[prevBeat] ?? BEAT_STATUS_MAPS[0]!
          const nextMap = BEAT_STATUS_MAPS[nextBeat] ?? BEAT_STATUS_MAPS[0]!

          // Find which task moved on this beat (works for both forward scroll and rollback)
          let movedTaskId: string | null = null
          let targetCol: DemoStatus | null = null
          for (const task of INITIAL_DEMO_TASKS) {
            if (prevMap[task.id] !== nextMap[task.id]) {
              movedTaskId = task.id
              targetCol = nextMap[task.id] ?? null
              break
            }
          }

          captureRects()
          setActiveBeat(nextBeat)
          setTasks(buildTasksForBeat(nextBeat))

          if (targetCol) {
            flashDropColumn(targetCol)
            if (targetCol === "DONE" && movedTaskId) {
              triggerDoneCelebration(movedTaskId)
            }
          }
        }
      }
      return boardChoreography(p)
    },
    [captureRects, flashDropColumn, triggerDoneCelebration]
  )

  useStage(sectionRef, choreographyWithBeats, {
    id: "workflow",
    surface: "light",
    damping: 8,
  })

  // Pure custom FLIP cross-column parabolic arc flight + smooth sibling reflow (zero framer-motion)
  React.useLayoutEffect(() => {
    if (reducedMotion || prevRectsRef.current.size === 0) {
      prevRectsRef.current.clear()
      return
    }

    const prevRects = prevRectsRef.current
    prevRectsRef.current = new Map()

    cardRefs.current.forEach((node, id) => {
      const prev = prevRects.get(id)
      if (!prev) return
      const next = node.getBoundingClientRect()
      const dx = prev.left - next.left
      const dy = prev.top - next.top

      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return

      if (Math.abs(dx) > 40) {
        // Joyful physical pick-up -> parabolic arc glide -> soft elastic touchdown
        const liftY = Math.min(-24, dy * 0.5 - 20)
        const tilt = dx > 0 ? -4.2 : 4.2
        node.animate(
          [
            {
              transform: `translate3d(${dx}px, ${dy}px, 0) scale(1) rotate(0deg)`,
              boxShadow: "0 1px 2px rgba(17, 17, 20, 0.06)",
              zIndex: 40,
            },
            {
              transform: `translate3d(${dx * 0.46}px, ${liftY}px, 0) scale(1.06) rotate(${tilt}deg)`,
              boxShadow: "0 24px 48px -12px rgba(17, 17, 20, 0.24)",
              zIndex: 40,
              offset: 0.46,
            },
            {
              transform: "translate3d(0, 2px, 0) scale(0.985) rotate(0deg)",
              boxShadow: "0 8px 20px -6px rgba(17, 17, 20, 0.12)",
              zIndex: 40,
              offset: 0.84,
            },
            {
              transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)",
              boxShadow: "0 1px 2px rgba(17, 17, 20, 0.06)",
              zIndex: 1,
            },
          ],
          {
            duration: 720,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          }
        )
      } else {
        // Gentle sibling reflow within the same column
        node.animate(
          [
            { transform: `translate3d(0, ${dy}px, 0)` },
            { transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration: 420,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          }
        )
      }
    })
  }, [tasks, reducedMotion])

  const moveTaskToStatus = (taskId: string, nextStatus: DemoStatus) => {
    const current = tasks.find((t) => t.id === taskId)
    if (!current || current.status === nextStatus) return
    captureRects()
    manualModeRef.current = true
    setManualMode(true)
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: nextStatus } : task
      )
    )
    flashDropColumn(nextStatus)
    if (nextStatus === "DONE") {
      triggerDoneCelebration(taskId)
    }
  }

  const moveTask = (taskId: string, direction: -1 | 1) => {
    const current = tasks.find((t) => t.id === taskId)
    if (!current) return
    const currentIdx = STATUS_ORDER.indexOf(current.status)
    const nextIdx = Math.min(
      STATUS_ORDER.length - 1,
      Math.max(0, currentIdx + direction)
    )
    const nextStatus = STATUS_ORDER[nextIdx]
    if (!nextStatus || nextIdx === currentIdx) return
    moveTaskToStatus(taskId, nextStatus)
  }

  const toggleDone = (taskId: string) => {
    const current = tasks.find((t) => t.id === taskId)
    if (!current) return
    const nextStatus: DemoStatus = current.status === "DONE" ? "TODO" : "DONE"
    moveTaskToStatus(taskId, nextStatus)
  }

  const syncToScroll = () => {
    captureRects()
    manualModeRef.current = false
    setManualMode(false)
    const currentBeat = lastBeatRef.current
    setActiveBeat(currentBeat)
    setTasks(buildTasksForBeat(currentBeat))
  }

  const handleDragStart = (
    e: React.DragEvent<HTMLElement>,
    taskId: string
  ) => {
    setDraggingId(taskId)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/plain", taskId)
  }

  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    status: DemoStatus
  ) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
    if (dragOverCol !== status) setDragOverCol(status)
  }

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    status: DemoStatus
  ) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData("text/plain") || draggingId
    setDragOverCol(null)
    setDraggingId(null)
    if (taskId) {
      moveTaskToStatus(taskId, status)
    }
  }

  const handleDragEnd = () => {
    setDraggingId(null)
    setDragOverCol(null)
  }

  const doneCount = tasks.filter((t) => t.status === "DONE").length
  const completionPct = Math.round((doneCount / tasks.length) * 100)
  const storyCaption = manualMode
    ? "Manual mode — drag any card or reset to scroll"
    : (BEAT_CAPTIONS[activeBeat] ?? BEAT_CAPTIONS[0]!)

  return (
    <section
      ref={sectionRef}
      id="workflow"
      className="relative z-20 runway-board bg-joy-cloud text-joy-ink"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden perspective-stage-wide">
        <div className="mx-auto flex h-full w-full max-w-editorial flex-col justify-between gap-2.5 sm:gap-3.5 px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-3.5 sm:pb-5">
          {/* Top Crisp Header with Masked Editorial Rise & Generous Navbar Clearance */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 sm:gap-4 shrink-0">
            <div className="overflow-hidden pb-1">
              <h2
                className="joy-display-lg text-joy-ink will-change-transform"
                style={{
                  transform: "translate3d(0, var(--b-head-y, 0%), 0)",
                  opacity: "var(--b-head-o, 1)",
                }}
              >
                Move a card. Feel the relief
                <span className="text-joy-coral">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-joy-muted">
              Keep scrolling to watch tasks glide across stages — or grab and
              drag any card yourself.
            </p>
          </div>

          {/* Mobile 4-Col Stage Switcher */}
          <div className="grid grid-cols-4 lg:hidden gap-1.5 shrink-0">
            {BOARD_COLUMNS.map((col) => {
              const count = tasks.filter((t) => t.status === col.id).length
              const active = mobileCol === col.id
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setMobileCol(col.id)}
                  className={`inline-flex items-center justify-center gap-1 rounded-full px-2 py-1.5 text-2xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-joy-ink text-joy-white"
                      : "bg-joy-white border border-joy-line text-joy-muted"
                  }`}
                >
                  <span className="truncate">{col.label}</span>
                  <span className="opacity-75 tabular">{count}</span>
                </button>
              )
            })}
          </div>

          {/* 3D Perspective Unfolding Board Canvas */}
          <div className="flex-1 min-h-0 rounded-3xl border border-joy-line bg-joy-white p-3 sm:p-4 shadow-tactile-float flex flex-col justify-between gap-2.5 sm:gap-3 will-change-transform board-unfold-stage">
            <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-4 gap-3">
              {BOARD_COLUMNS.map((col, colIndex) => {
                const colTasks = tasks.filter((t) => t.status === col.id)
                const isFirst = colIndex === 0
                const isLast = colIndex === BOARD_COLUMNS.length - 1
                const visibleOnMobile = mobileCol === col.id
                const isDropHighlighted =
                  dragOverCol === col.id || justDroppedCol === col.id

                return (
                  <div
                    key={col.id}
                    style={COLUMN_CASCADE_STYLE[colIndex]}
                    onDragOver={(e) => handleDragOver(e, col.id)}
                    onDragLeave={() => {
                      if (dragOverCol === col.id) setDragOverCol(null)
                    }}
                    onDrop={(e) => handleDrop(e, col.id)}
                    className={`flex flex-col min-h-0 rounded-2xl p-2.5 sm:p-3 transition-all duration-300 will-change-transform ${
                      visibleOnMobile ? "flex" : "hidden lg:flex"
                    } ${
                      isDropHighlighted
                        ? `${col.dropBg} ${col.dropRing}`
                        : "bg-joy-cloud/80"
                    }`}
                  >
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-joy-line shrink-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-full transition-transform duration-300 ${col.dot} ${
                            isDropHighlighted ? "scale-125" : ""
                          }`}
                        />
                        <h3 className="font-heading text-xs font-bold text-joy-ink">
                          {col.label}
                        </h3>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-micro font-bold tabular transition-transform duration-300 ${col.pillBg} ${
                          isDropHighlighted ? "scale-110" : ""
                        }`}
                      >
                        {colTasks.length}
                      </span>
                    </div>

                    <div className="flex-1 space-y-2 overflow-y-auto lg:overflow-visible no-scrollbar">
                      {colTasks.length === 0 ? (
                        <div className="py-5 rounded-2xl border border-dashed border-joy-line text-center text-xs text-joy-soft">
                          Drop a card here
                        </div>
                      ) : (
                        colTasks.map((task) => {
                          const isDone = task.status === "DONE"
                          const isBeingDragged = draggingId === task.id
                          const isCelebrating = celebrateTaskId === task.id
                          return (
                            <article
                              key={task.id}
                              ref={(node) => {
                                if (node) {
                                  cardRefs.current.set(task.id, node)
                                } else {
                                  cardRefs.current.delete(task.id)
                                }
                              }}
                              draggable
                              onDragStart={(e) => handleDragStart(e, task.id)}
                              onDragEnd={handleDragEnd}
                              className={`relative rounded-2xl border border-joy-line bg-joy-white p-2.5 sm:p-3 shadow-2xs hover:shadow-tactile-card hover:-translate-y-0.5 transition-all cursor-grab active:cursor-grabbing will-change-transform group ${
                                isBeingDragged ? "opacity-45 scale-95" : ""
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <div className="flex items-center gap-1.5">
                                  <GripVertical className="w-3 h-3 text-joy-soft/60 group-hover:text-joy-ink transition-colors shrink-0" />
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-micro font-semibold ${task.tagClass}`}
                                  >
                                    {task.tag}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => toggleDone(task.id)}
                                  aria-label={`Mark ${task.title} as ${isDone ? "to do" : "done"}`}
                                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                                    isDone
                                      ? "border-joy-emerald bg-joy-emerald text-joy-white"
                                      : "border-joy-line text-transparent hover:border-joy-coral"
                                  } ${isCelebrating ? "animate-check-pop" : ""}`}
                                >
                                  <Check className="w-3 h-3" strokeWidth={3} />
                                </button>
                              </div>

                              <p
                                className={`text-xs font-semibold leading-snug ${
                                  isDone
                                    ? "text-joy-soft line-through"
                                    : "text-joy-ink"
                                }`}
                              >
                                {task.title}
                              </p>

                              <div className="mt-2 pt-2 border-t border-joy-line/70 flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 min-w-0 truncate text-2xs">
                                  <span
                                    className={`flex h-5 w-5 items-center justify-center rounded-full text-micro font-bold shrink-0 ${task.avatarClass}`}
                                  >
                                    {task.owner[0]}
                                  </span>
                                  <span className="font-medium text-joy-ink truncate">
                                    {task.owner}
                                  </span>
                                  <span className="text-joy-soft">&bull;</span>
                                  <span className="text-joy-muted">
                                    {isDone ? "Done" : task.due}
                                  </span>
                                </div>

                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    disabled={isFirst}
                                    onClick={() => moveTask(task.id, -1)}
                                    aria-label={`Move ${task.title} left`}
                                    className="rounded-full p-1 border border-joy-line text-joy-muted hover:text-joy-ink disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                                  >
                                    <ArrowLeft className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isLast}
                                    onClick={() => moveTask(task.id, 1)}
                                    aria-label={`Move ${task.title} right`}
                                    className="rounded-full p-1 border border-joy-line text-joy-muted hover:border-joy-coral hover:bg-joy-coral hover:text-joy-white disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                                  >
                                    <ArrowRight className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            </article>
                          )
                        })
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Scroll Beat Story Caption + Multi-Color Progress Footer */}
            <div className="pt-2 border-t border-joy-line flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                {/* 4 Mini Beat Progress Dots */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex items-center gap-1"
                >
                  {[1, 2, 3, 4].map((step) => {
                    const reached = !manualMode && activeBeat >= step
                    const current = !manualMode && activeBeat === step
                    return (
                      <span
                        key={step}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          current
                            ? "w-4 bg-joy-coral"
                            : reached
                              ? "w-1.5 bg-joy-ink"
                              : "w-1.5 bg-joy-line"
                        }`}
                      />
                    )
                  })}
                </div>
                <span className="font-medium text-joy-muted">
                  <strong className="font-bold text-joy-ink">
                    {doneCount} of {tasks.length} complete
                  </strong>{" "}
                  <span className="hidden sm:inline">
                    &mdash; {storyCaption}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-3 flex-1 max-w-xs">
                <div className="flex-1 h-2.5 rounded-full bg-joy-cloud overflow-hidden flex gap-0.5 p-0.5">
                  {BOARD_COLUMNS.map((col) => {
                    const count = tasks.filter(
                      (t) => t.status === col.id
                    ).length
                    if (count === 0) return null
                    const pct = (count / tasks.length) * 100
                    return (
                      <div
                        key={col.id}
                        className={`h-full first:rounded-l-full last:rounded-r-full transition-all duration-500 ${col.dot}`}
                        style={{ width: `${pct}%` }}
                      />
                    )
                  })}
                </div>
                <span
                  className={`font-bold tabular transition-colors duration-300 ${
                    celebrateTaskId ? "text-joy-emerald" : "text-joy-ink"
                  }`}
                >
                  {completionPct}%
                </span>
                {manualMode && (
                  <button
                    type="button"
                    onClick={syncToScroll}
                    className="inline-flex items-center gap-1 rounded-full bg-joy-cloud hover:bg-joy-line px-2.5 py-1 text-2xs font-semibold text-joy-ink transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
