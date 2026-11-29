"use client"

import * as React from "react"
import { Calendar, Check, Clock, RotateCcw } from "lucide-react"
import { useStage } from "@/hooks/use-stage"
import { deadlinesChoreography } from "./choreography"

interface MorningTask {
  readonly id: string
  readonly title: string
  readonly board: string
  readonly owner: string
  readonly avatarClass: string
  readonly dueLabel: string
  readonly bucket: "today" | "soon" | "later"
}

const INITIAL_MORNING_TASKS: ReadonlyArray<MorningTask> = [
  {
    id: "m1",
    title: "Send final headcount for Friday team lunch",
    board: "Team Events",
    owner: "Maya",
    avatarClass: "bg-joy-coral text-joy-white",
    dueLabel: "Due today · 4 PM",
    bucket: "today",
  },
  {
    id: "m2",
    title: "Share homepage preview link with Nadia",
    board: "Client Projects",
    owner: "Sarah",
    avatarClass: "bg-joy-marigold text-joy-ink",
    dueLabel: "Tomorrow · 11 AM",
    bucket: "soon",
  },
  {
    id: "m3",
    title: "Review onboarding checklist with Alex",
    board: "People",
    owner: "Alex",
    avatarClass: "bg-joy-cobalt text-joy-white",
    dueLabel: "In 2 days",
    bucket: "soon",
  },
  {
    id: "m4",
    title: "Plan next month's content calendar ideas",
    board: "Marketing",
    owner: "Prasetyo",
    avatarClass: "bg-joy-emerald text-joy-white",
    dueLabel: "Next Tuesday",
    bucket: "later",
  },
]

type FilterTab = "all" | "today" | "soon"

export function DeadlinesSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [filter, setFilter] = React.useState<FilterTab>("all")
  const [doneIds, setDoneIds] = React.useState<string[]>([])

  useStage(sectionRef, deadlinesChoreography, {
    id: "deadlines",
    surface: "dark",
    damping: 8,
    activeAtProgress: 0.22,
  })

  const toggleDone = (id: string) => {
    setDoneIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const visibleTasks = INITIAL_MORNING_TASKS.filter((task) => {
    if (filter === "today") return task.bucket === "today"
    if (filter === "soon")
      return task.bucket === "today" || task.bucket === "soon"
    return true
  })

  const remainingCount = INITIAL_MORNING_TASKS.length - doneIds.length

  return (
    <section
      ref={sectionRef}
      id="deadlines"
      className="relative z-40 runway-deadlines bg-joy-white text-joy-white"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* Expanding Dark Circle Portal (clip-path: circle(14% -> 105%)) */}
        <div
          className="relative h-full w-full bg-joy-night text-joy-white will-change-transform"
          style={{
            clipPath: "var(--portal-clip, circle(14% at 50% 50%))",
          }}
        >
          {/* Background Kinetic Lateral Display Band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden select-none opacity-6"
          >
            <p
              className="joy-wordmark whitespace-nowrap text-joy-white will-change-transform"
              style={{
                transform: "translate3d(var(--d-marq-x, 8vw), 0, 0)",
              }}
            >
              48 HOURS EARLY &bull; ZERO SURPRISES &bull; 48 HOURS EARLY
            </p>
          </div>

          <div className="relative z-10 mx-auto flex h-full w-full max-w-editorial flex-col justify-between gap-2 sm:gap-4 px-5 sm:px-8 lg:px-12 pt-16 sm:pt-18 pb-4 sm:pb-6">
            {/* Top Crisp Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 shrink-0">
              <h2 className="joy-display-lg text-joy-white">
                Catch deadlines 48h early
                <span className="text-joy-coral">.</span>
              </h2>
              <p className="hidden sm:block max-w-sm text-xs sm:text-sm text-joy-white/65">
                Every morning, Tasko surfaces what is due today and what is
                coming up in 48 hours so nothing sneaks up on you.
              </p>
            </div>

            {/* Interactive Morning Focus Deck */}
            <div
              className="flex-1 min-h-0 flex flex-col justify-center will-change-transform"
              style={{
                opacity: "var(--d-card-o, 0)",
                transform:
                  "translate3d(0, var(--d-card-y, 2.2rem), 0) scale(var(--d-card-s, 0.94))",
              }}
            >
              <div className="mx-auto w-full max-w-4xl rounded-3xl border border-joy-night-line bg-joy-night-card p-4 sm:p-6 shadow-editorial-dark space-y-3 sm:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-joy-night-line">
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-joy-white">
                      Morning Focus Queue
                    </h3>
                    <p className="text-2xs text-joy-white/55">
                      {remainingCount === 0
                        ? "All upcoming deadlines cleared!"
                        : `${remainingCount} upcoming ${remainingCount === 1 ? "task" : "tasks"} across your workspaces`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: "all", label: "All (4)" },
                        { id: "soon", label: "Next 48h (3)" },
                        { id: "today", label: "Today (1)" },
                      ] as const
                    ).map((tab) => {
                      const active = filter === tab.id
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setFilter(tab.id)}
                          className={`rounded-full px-3 py-1 text-2xs sm:text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? "bg-joy-coral text-joy-white"
                              : "bg-joy-white/8 text-joy-white/65 hover:text-joy-white"
                          }`}
                        >
                          {tab.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-2.5">
                  {visibleTasks.map((task) => {
                    const isDone = doneIds.includes(task.id)
                    const badgeClass = isDone
                      ? "bg-joy-emerald/20 text-joy-emerald"
                      : task.bucket === "today"
                        ? "bg-joy-coral/20 text-joy-coral"
                        : task.bucket === "soon"
                          ? "bg-joy-marigold/20 text-joy-marigold"
                          : "bg-joy-cobalt/20 text-joy-cobalt-wash"

                    return (
                      <div
                        key={task.id}
                        className={`rounded-2xl border p-2.5 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 transition-colors ${
                          isDone
                            ? "border-joy-emerald/30 bg-joy-emerald/8"
                            : "border-joy-night-line bg-joy-night/70"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-2xs sm:text-xs font-bold shrink-0 ${task.avatarClass}`}
                          >
                            {task.owner[0]}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`text-xs sm:text-sm font-semibold truncate ${
                                isDone
                                  ? "line-through text-joy-white/40"
                                  : "text-joy-white"
                              }`}
                            >
                              {task.title}
                            </p>
                            <p className="text-micro sm:text-2xs text-joy-white/50 truncate">
                              {task.board} &bull; {task.owner}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pl-10 sm:pl-0">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-micro sm:text-2xs font-semibold ${badgeClass}`}
                          >
                            {task.bucket === "later" ? (
                              <Calendar className="w-3 h-3" />
                            ) : (
                              <Clock className="w-3 h-3" />
                            )}
                            <span>{isDone ? "Done" : task.dueLabel}</span>
                          </span>

                          <button
                            type="button"
                            onClick={() => toggleDone(task.id)}
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-2xs sm:text-xs font-semibold transition-colors cursor-pointer ${
                              isDone
                                ? "bg-joy-emerald text-joy-white"
                                : "border border-joy-white/20 text-joy-white hover:border-joy-coral hover:bg-joy-coral"
                            }`}
                          >
                            <Check className="w-3 h-3" strokeWidth={3} />
                            <span>{isDone ? "Cleared" : "Mark done"}</span>
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {doneIds.length > 0 && (
                  <div className="pt-2 border-t border-joy-night-line flex justify-end">
                    <button
                      type="button"
                      onClick={() => setDoneIds([])}
                      className="inline-flex items-center gap-1 rounded-full bg-joy-white/10 hover:bg-joy-white/20 px-3 py-1 text-2xs font-semibold text-joy-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset queue</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
