"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react"
import {
  BOARD_COLUMNS,
  INITIAL_DEMO_TASKS,
  type DemoStatus,
  type DemoTask,
} from "./act-board/board-section"
import { TEAM_CAPABILITIES } from "./act-teams/teams-section"
import { CloseSection } from "./act-close/close-section"

const STATUS_ORDER: DemoStatus[] = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"]

export function ReducedMotionStory() {
  const [tasks, setTasks] = React.useState<DemoTask[]>([...INITIAL_DEMO_TASKS])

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
        if (!nextStatus) return task
        return { ...task, status: nextStatus }
      })
    )
  }

  return (
    <main className="bg-joy-white text-joy-ink">
      <section id="overview" className="pt-28 pb-20 border-b border-joy-line">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12 space-y-8">
          <h1 className="joy-display-hero text-joy-ink">
            Stop juggling everything in your head
            <span className="text-joy-coral">.</span>
          </h1>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="max-w-lg text-base text-joy-muted">
              Tasko turns scattered projects, teammates, and deadlines into one
              bright, simple board you actually enjoy opening.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-full bg-joy-coral hover:bg-joy-coral-hover text-joy-white px-6 py-3 text-sm font-bold"
              >
                <span>Start your free board</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full border border-joy-ink/20 px-6 py-3 text-sm font-semibold text-joy-ink"
              >
                <span>Try instant demo</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="workflow" className="bg-joy-cloud py-20 border-b border-joy-line">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12 space-y-8">
          <h2 className="joy-display-lg">
            Move a card. Feel the relief<span className="text-joy-coral">.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {BOARD_COLUMNS.map((col, colIndex) => {
              const colTasks = tasks.filter((t) => t.status === col.id)
              return (
                <div
                  key={col.id}
                  className="rounded-2xl bg-joy-white border border-joy-line p-4 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{col.label}</span>
                    <span className={`rounded-full px-2 py-0.5 text-micro ${col.pillBg}`}>
                      {colTasks.length}
                    </span>
                  </div>
                  {colTasks.map((task) => (
                    <article
                      key={task.id}
                      className="rounded-2xl border border-joy-line bg-joy-cloud/50 p-3 space-y-2"
                    >
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-micro font-semibold ${task.tagClass}`}>
                        {task.tag}
                      </span>
                      <p className="text-xs font-semibold">{task.title}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-joy-line">
                        <span className="text-2xs text-joy-muted">{task.owner}</span>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            disabled={colIndex === 0}
                            onClick={() => moveTask(task.id, -1)}
                            aria-label={`Move ${task.title} left`}
                            className="rounded-full p-1 border border-joy-line disabled:opacity-25 cursor-pointer"
                          >
                            <ArrowLeft className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={colIndex === BOARD_COLUMNS.length - 1}
                            onClick={() => moveTask(task.id, 1)}
                            aria-label={`Move ${task.title} right`}
                            className="rounded-full p-1 border border-joy-line disabled:opacity-25 cursor-pointer"
                          >
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="teams" className="bg-joy-white py-20 border-b border-joy-line">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12 space-y-8">
          <h2 className="joy-display-lg">
            Built for how teams work<span className="text-joy-coral">.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEAM_CAPABILITIES.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-joy-line bg-joy-cloud/60 p-6 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-joy-muted">
                  <span className={`h-2.5 w-2.5 rounded-full ${item.accentDot}`} />
                  <span>{item.step}</span>
                </div>
                <h3 className="font-heading text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-joy-muted">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="deadlines" className="bg-joy-night text-joy-white py-20">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12 space-y-6">
          <h2 className="joy-display-lg">
            Catch deadlines 48h early<span className="text-joy-coral">.</span>
          </h2>
          <p className="max-w-lg text-sm text-joy-white/70">
            Tasko automatically highlights overdue tasks and 48-hour deadlines
            in your Morning Focus Queue.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-joy-emerald/20 text-joy-emerald px-4 py-2 text-xs font-semibold">
            <Check className="w-4 h-4" />
            <span>Automatic overdue &amp; 48-hour triage enabled</span>
          </div>
        </div>
      </section>

      <CloseSection />
    </main>
  )
}
