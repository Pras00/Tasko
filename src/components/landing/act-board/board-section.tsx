"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react"
import { useStage } from "@/hooks/use-stage"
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
}> = [
  {
    id: "TODO",
    label: "To Do",
    dot: "bg-joy-coral",
    pillBg: "bg-joy-coral-wash text-joy-coral-ink",
  },
  {
    id: "IN_PROGRESS",
    label: "Doing",
    dot: "bg-joy-cobalt",
    pillBg: "bg-joy-cobalt-wash text-joy-cobalt-ink",
  },
  {
    id: "IN_REVIEW",
    label: "Reviewing",
    dot: "bg-joy-marigold",
    pillBg: "bg-joy-marigold-wash text-joy-marigold-ink",
  },
  {
    id: "DONE",
    label: "Done",
    dot: "bg-joy-emerald",
    pillBg: "bg-joy-emerald-wash text-joy-emerald-ink",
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

const COLUMN_MOTION = [
  { transform: "translate3d(0, var(--c0-y, 0px), 0) rotate(var(--c0-r, 0deg))" },
  { transform: "translate3d(0, var(--c1-y, 0px), 0) rotate(var(--c1-r, 0deg))" },
  { transform: "translate3d(0, var(--c2-y, 0px), 0) rotate(var(--c2-r, 0deg))" },
  { transform: "translate3d(0, var(--c3-y, 0px), 0) rotate(var(--c3-r, 0deg))" },
] as const

export function BoardSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [tasks, setTasks] = React.useState<DemoTask[]>([...INITIAL_DEMO_TASKS])
  const [mobileCol, setMobileCol] = React.useState<DemoStatus>("IN_PROGRESS")
  const [movedCount, setMovedCount] = React.useState(0)

  useStage(sectionRef, boardChoreography, {
    id: "workflow",
    surface: "light",
    damping: 8,
  })

  const moveTask = (taskId: string, direction: -1 | 1) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task
        const currentIdx = STATUS_ORDER.indexOf(task.status)
        const nextIdx = Math.min(
          STATUS_ORDER.length - 1,
          Math.max(0, currentIdx + direction)
        )
        const nextStatus = STATUS_ORDER[nextIdx]
        if (!nextStatus || nextIdx === currentIdx) return task
        return { ...task, status: nextStatus }
      })
    )
    setMovedCount((c) => c + 1)
  }

  const toggleDone = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task
        return { ...task, status: task.status === "DONE" ? "TODO" : "DONE" }
      })
    )
    setMovedCount((c) => c + 1)
  }

  const resetBoard = () => {
    setTasks([...INITIAL_DEMO_TASKS])
    setMovedCount(0)
  }

  const doneCount = tasks.filter((t) => t.status === "DONE").length
  const completionPct = Math.round((doneCount / tasks.length) * 100)

  return (
    <section
      ref={sectionRef}
      id="workflow"
      className="relative z-20 runway-board bg-joy-cloud text-joy-ink"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div className="mx-auto flex h-full w-full max-w-editorial flex-col justify-between gap-2.5 px-5 sm:px-8 lg:px-12 pt-16 sm:pt-18 pb-4 sm:pb-6">
          {/* Top Crisp Header */}
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 sm:gap-4 will-change-transform"
            style={{
              transform: "translate3d(0, var(--b-head-y, 0rem), 0)",
            }}
          >
            <h2 className="joy-display-lg text-joy-ink">
              Move a card. Feel the relief
              <span className="text-joy-coral">.</span>
            </h2>
            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-joy-muted">
              Tick off a circle or move any task across four clear stages. Your
              whole team sees progress update live.
            </p>
          </div>

          {/* Mobile 4-Col Stage Switcher */}
          <div className="grid grid-cols-4 lg:hidden gap-1.5">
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

          {/* Clip-Path Expanding Board Canvas */}
          <div
            className="flex-1 min-h-0 rounded-3xl border border-joy-line bg-joy-white p-3.5 sm:p-5 shadow-tactile-float flex flex-col justify-between gap-3 will-change-transform"
            style={{ clipPath: "var(--b-clip, inset(0% round 24px))" }}
          >
            <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-4 gap-3.5">
              {BOARD_COLUMNS.map((col, colIndex) => {
                const colTasks = tasks.filter((t) => t.status === col.id)
                const isFirst = colIndex === 0
                const isLast = colIndex === BOARD_COLUMNS.length - 1
                const visibleOnMobile = mobileCol === col.id

                return (
                  <div
                    key={col.id}
                    className={`flex flex-col min-h-0 rounded-2xl bg-joy-cloud/80 p-2.5 sm:p-3 ${
                      visibleOnMobile ? "flex" : "hidden lg:flex"
                    }`}
                  >
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-joy-line">
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${col.dot}`} />
                        <h3 className="font-heading text-xs font-bold text-joy-ink">
                          {col.label}
                        </h3>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-micro font-bold tabular ${col.pillBg}`}
                      >
                        {colTasks.length}
                      </span>
                    </div>

                    <div
                      className="flex-1 space-y-2.5 overflow-y-auto no-scrollbar will-change-transform"
                      style={COLUMN_MOTION[colIndex]}
                    >
                      {colTasks.length === 0 ? (
                        <div className="py-6 rounded-2xl border border-dashed border-joy-line text-center text-xs text-joy-soft">
                          Empty column
                        </div>
                      ) : (
                        colTasks.map((task) => {
                          const isDone = task.status === "DONE"
                          return (
                            <article
                              key={task.id}
                              className="rounded-2xl border border-joy-line bg-joy-white p-3 shadow-2xs hover:shadow-tactile-card transition-shadow"
                            >
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-micro font-semibold ${task.tagClass}`}
                                >
                                  {task.tag}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => toggleDone(task.id)}
                                  aria-label={`Mark ${task.title} as ${isDone ? "to do" : "done"}`}
                                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                                    isDone
                                      ? "border-joy-emerald bg-joy-emerald text-joy-white"
                                      : "border-joy-line text-transparent hover:border-joy-coral"
                                  }`}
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

                              <div className="mt-2.5 pt-2 border-t border-joy-line/70 flex items-center justify-between gap-2">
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

            {/* Crisp Multi-Color Progress Footer */}
            <div className="pt-2 border-t border-joy-line flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-medium text-joy-muted">
                <strong className="font-bold text-joy-ink">
                  {doneCount} of {tasks.length} complete
                </strong>{" "}
                &mdash;{" "}
                {doneCount === tasks.length
                  ? "Board completely cleared!"
                  : "Click any checkmark or arrow to test."}
              </span>

              <div className="flex items-center gap-3 flex-1 max-w-xs">
                <div className="flex-1 h-2.5 rounded-full bg-joy-cloud overflow-hidden flex gap-0.5 p-0.5">
                  {BOARD_COLUMNS.map((col) => {
                    const count = tasks.filter((t) => t.status === col.id).length
                    if (count === 0) return null
                    const pct = (count / tasks.length) * 100
                    return (
                      <div
                        key={col.id}
                        className={`h-full first:rounded-l-full last:rounded-r-full transition-all duration-300 ${col.dot}`}
                        style={{ width: `${pct}%` }}
                      />
                    )
                  })}
                </div>
                <span className="font-bold text-joy-ink tabular">
                  {completionPct}%
                </span>
                {movedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetBoard}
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
