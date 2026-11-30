"use client"

import * as React from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { TaskoMark } from "@/components/logo"

interface ShowcaseTask {
  readonly id: string
  readonly tag: string
  readonly title: string
  readonly owner: string
  readonly when: string
  readonly bgClass: string
  readonly pillClass: string
  readonly dividerClass: string
  readonly checkIdle: string
  readonly checkDone: string
  readonly tiltClass: string
}

const SHOWCASE_TASKS: ReadonlyArray<ShowcaseTask> = [
  {
    id: "auth-t1",
    tag: "Design",
    title: "Refresh homepage hero & color cards",
    owner: "Maya",
    when: "Today",
    bgClass: "bg-joy-coral text-joy-white",
    pillClass: "bg-joy-white/20 text-joy-white",
    dividerClass: "border-joy-white/25",
    checkIdle: "border-joy-white/55 text-transparent hover:border-joy-white",
    checkDone: "border-joy-white bg-joy-white text-joy-coral",
    tiltClass: "-rotate-1 hover:rotate-0",
  },
  {
    id: "auth-t2",
    tag: "Client",
    title: "Review Q2 proposal with Nadia",
    owner: "Sarah",
    when: "Tomorrow",
    bgClass: "bg-joy-marigold text-joy-ink",
    pillClass: "bg-joy-ink/12 text-joy-ink",
    dividerClass: "border-joy-ink/15",
    checkIdle: "border-joy-ink/40 text-transparent hover:border-joy-ink",
    checkDone: "border-joy-ink bg-joy-ink text-joy-marigold",
    tiltClass: "rotate-1 hover:rotate-0 translate-x-3",
  },
  {
    id: "auth-t3",
    tag: "Team",
    title: "Invite everyone to shared workspace",
    owner: "Prasetyo",
    when: "Done",
    bgClass: "bg-joy-emerald text-joy-white",
    pillClass: "bg-joy-white/20 text-joy-white",
    dividerClass: "border-joy-white/25",
    checkIdle: "border-joy-white/55 text-transparent hover:border-joy-white",
    checkDone: "border-joy-white bg-joy-white text-joy-emerald",
    tiltClass: "-rotate-1 hover:rotate-0",
  },
]

export function AuthShowcase() {
  const [doneIds, setDoneIds] = React.useState<string[]>(["auth-t3"])

  const toggleTask = (id: string) => {
    setDoneIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const doneCount = doneIds.length
  const pct = Math.round((doneCount / SHOWCASE_TASKS.length) * 100)

  return (
    <div className="relative h-full w-full bg-joy-night text-joy-white flex flex-col justify-between p-8 xl:p-12 overflow-hidden select-none">
      {/* Subtle Oversized Background Wordmark Texture */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-6 joy-wordmark text-joy-white/4"
      >
        tasko<span className="text-joy-coral/15">.</span>
      </p>

      {/* Top Brand Lockup + Live Progress */}
      <div className="relative z-10 flex items-center justify-between text-xs text-joy-white/60">
        <Link href="/" className="inline-flex items-center gap-2.5 group">
          <TaskoMark
            tone="light"
            className="h-7 w-7 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-heading text-xl font-extrabold tracking-tight text-joy-white">
            tasko<span className="text-joy-coral">.</span>
          </span>
        </Link>
        <span className="font-medium tabular">
          {doneCount} of {SHOWCASE_TASKS.length} done ({pct}%)
        </span>
      </div>

      {/* Center Interactive Vibrant Task Stack */}
      <div className="relative z-10 my-auto w-full max-w-md mx-auto space-y-3 py-4">
        {SHOWCASE_TASKS.map((task) => {
          const isDone = doneIds.includes(task.id)
          return (
            <article
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`rounded-2xl p-4 shadow-editorial-dark transition-all duration-300 cursor-pointer ${task.bgClass} ${task.tiltClass}`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-micro font-semibold ${task.pillClass}`}
                >
                  {task.tag}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleTask(task.id)
                  }}
                  aria-label={`Toggle ${task.title}`}
                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                    isDone ? task.checkDone : task.checkIdle
                  }`}
                >
                  <Check className="w-3 h-3" strokeWidth={3} />
                </button>
              </div>

              <p
                className={`font-heading text-sm xl:text-base font-bold leading-snug ${
                  isDone ? "line-through opacity-65" : ""
                }`}
              >
                {task.title}
              </p>

              <div
                className={`mt-2.5 pt-2 border-t flex items-center justify-between text-2xs font-medium opacity-85 ${task.dividerClass}`}
              >
                <span>{task.owner}</span>
                <span>{isDone ? "Done" : task.when}</span>
              </div>
            </article>
          )
        })}
      </div>

      {/* Bottom Humanized Brand Statement */}
      <div className="relative z-10 space-y-2 max-w-md">
        <h2 className="font-heading text-2xl xl:text-3xl font-bold tracking-tight text-joy-white leading-tight">
          One bright board for everything on your plate
          <span className="text-joy-coral">.</span>
        </h2>
        <p className="text-xs xl:text-sm text-joy-white/60 leading-relaxed">
          Organize projects, assign clear owners, and catch deadlines 48 hours
          early — without the clutter.
        </p>
      </div>
    </div>
  )
}
