"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { useStage } from "@/hooks/use-stage"
import { teamsChoreography } from "./choreography"

export interface TeamCapability {
  readonly id: "workspaces" | "roles" | "ownership" | "activity"
  readonly step: string
  readonly title: string
  readonly summary: string
  readonly accentDot: string
  readonly targetProgress: number
}

export const TEAM_CAPABILITIES: ReadonlyArray<TeamCapability> = [
  {
    id: "workspaces",
    step: "01",
    title: "Separate spaces for every project",
    summary:
      "Keep client work, product launches, and personal goals in dedicated boards — never mixed into one messy list.",
    accentDot: "bg-joy-coral",
    targetProgress: 0.05,
  },
  {
    id: "roles",
    step: "02",
    title: "Clear Owner, Admin & Member roles",
    summary:
      "Invite teammates by email and decide who manages project settings and who focuses purely on shipping cards.",
    accentDot: "bg-joy-cobalt",
    targetProgress: 0.42,
  },
  {
    id: "ownership",
    step: "03",
    title: "One clear owner on every task",
    summary:
      "Assign one teammate, set a priority from Low to Urgent, and attach a due date so nothing falls between the cracks.",
    accentDot: "bg-joy-marigold",
    targetProgress: 0.72,
  },
  {
    id: "activity",
    step: "04",
    title: "Automatic live activity trail",
    summary:
      "Every card move, edit, and completion is recorded quietly on the timeline — no manual status check-ins needed.",
    accentDot: "bg-joy-emerald",
    targetProgress: 0.96,
  },
]

const ROW_OPACITY_VARS = [
  { opacity: "var(--a0, 1)" },
  { opacity: "var(--a1, 0.32)" },
  { opacity: "var(--a2, 0.32)" },
  { opacity: "var(--a3, 0.32)" },
] as const

const BAR_SCALE_VARS = [
  { transform: "scaleX(var(--bar0, 1))" },
  { transform: "scaleX(var(--bar1, 0))" },
  { transform: "scaleX(var(--bar2, 0))" },
  { transform: "scaleX(var(--bar3, 0))" },
] as const

export function TeamsSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useStage(sectionRef, teamsChoreography, {
    id: "teams",
    surface: "light",
    damping: 8,
  })

  // Clicking a chapter smoothly scrolls right to that card's dwell plateau
  const jumpToChapterProgress = (targetProgress: number) => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const sectionTop = window.scrollY + rect.top
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
    window.scrollTo({
      top: sectionTop + scrollable * targetProgress,
      behavior: "smooth",
    })
  }

  return (
    <section
      ref={sectionRef}
      id="teams"
      className="relative z-30 runway-teams bg-joy-white text-joy-ink"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div className="mx-auto flex h-full w-full max-w-editorial flex-col justify-between gap-3 sm:gap-4 px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-6 sm:pb-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 shrink-0">
            <h2 className="joy-display-lg text-joy-ink">
              Built for how teams work
              <span className="text-joy-coral">.</span>
            </h2>
            <p className="hidden sm:block max-w-xs text-xs sm:text-sm text-joy-muted">
              Scroll to flip through the deck — or click any step on the left.
            </p>
          </div>

          {/* Snapa-Style Scroll-Stepped Split Stage */}
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
            {/* Left 5 Cols: Scroll-Synced 4-Step Index */}
            <div className="lg:col-span-5 divide-y divide-joy-line border-y border-joy-line">
              {TEAM_CAPABILITIES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToChapterProgress(item.targetProgress)}
                  style={ROW_OPACITY_VARS[idx]}
                  className="relative w-full text-left py-2.5 sm:py-3 transition-opacity cursor-pointer block"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2.5 w-2.5 rounded-full shrink-0 ${item.accentDot}`}
                    />
                    <span className="font-mono text-2xs font-bold text-joy-soft tabular">
                      {item.step}
                    </span>
                    <span className="font-heading text-sm sm:text-lg font-bold text-joy-ink">
                      {item.title}
                    </span>
                  </div>
                  <p className="hidden sm:block mt-1 pl-10 text-xs text-joy-muted leading-relaxed">
                    {item.summary}
                  </p>
                  <span
                    aria-hidden="true"
                    style={BAR_SCALE_VARS[idx]}
                    className={`absolute left-0 bottom-0 h-0.5 w-full origin-left ${item.accentDot}`}
                  />
                </button>
              ))}
            </div>

            {/* Right 7 Cols: Physical Vibrant Card Stack Peel (4 Full-Color Cards Stacking on Scroll) */}
            <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-full max-h-96 w-full">
              {/* Card 01: Vivid Coral — Dedicated Workspaces */}
              <div
                className="absolute inset-0 overflow-hidden rounded-3xl bg-joy-coral text-joy-white p-4 sm:p-6 shadow-tactile-float flex flex-col justify-between gap-2 sm:gap-3 will-change-transform"
                style={{
                  transform:
                    "translate3d(0, var(--s0-y, 0px), 0) scale(var(--s0-s, 1)) rotate(var(--s0-r, 0deg))",
                }}
              >
                <div className="flex items-center justify-between text-xs font-semibold opacity-90 shrink-0">
                  <span>01 / Dedicated Workspaces</span>
                  <span className="rounded-full bg-joy-white/20 px-2.5 sm:px-3 py-0.5 sm:py-1">
                    3 active boards
                  </span>
                </div>

                <div className="space-y-2 sm:space-y-2.5">
                  {[
                    { name: "Spring Product Launch", members: "6 teammates", pct: 82 },
                    { name: "Studio Client Projects", members: "4 teammates", pct: 64 },
                    { name: "Personal & Weekly Goals", members: "Just you", pct: 90 },
                  ].map((proj) => (
                    <div
                      key={proj.name}
                      className="rounded-2xl bg-joy-white/15 p-2.5 sm:p-3 space-y-1 sm:space-y-1.5 backdrop-blur-xs"
                    >
                      <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                        <span>{proj.name}</span>
                        <span className="tabular">{proj.pct}%</span>
                      </div>
                      <div className="h-1.5 sm:h-2 rounded-full bg-joy-white/25 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-joy-white"
                          style={{ width: `${proj.pct}%` }}
                        />
                      </div>
                      <p className="text-2xs opacity-80">{proj.members}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 02: Fresh Cobalt — Team Roles */}
              <div
                className="absolute inset-0 overflow-hidden rounded-3xl bg-joy-cobalt text-joy-white p-4 sm:p-6 shadow-tactile-float flex flex-col justify-between gap-2 sm:gap-3 will-change-transform"
                style={{
                  transform:
                    "translate3d(0, calc(var(--s1-y, 114%) + var(--s1-shift, 0px)), 0) scale(var(--s1-s, 1)) rotate(var(--s1-r, 1.5deg))",
                }}
              >
                <div className="flex items-center justify-between text-xs font-semibold opacity-90">
                  <span>02 / Clear Team Roles</span>
                  <span className="rounded-full bg-joy-white/20 px-3 py-1">
                    Owner &bull; Admin &bull; Member
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { name: "Prasetyo Wibowo", role: "Owner", note: "Full project & settings control" },
                    { name: "Sarah Tan", role: "Admin", note: "Invites teammates & organizes boards" },
                    { name: "Alex Rivera", role: "Member", note: "Moves cards & ships assigned work" },
                  ].map((m) => (
                    <div
                      key={m.name}
                      className="rounded-2xl bg-joy-white/15 p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate">{m.name}</p>
                        <p className="text-2xs opacity-80 truncate">{m.note}</p>
                      </div>
                      <span className="rounded-full bg-joy-white text-joy-cobalt px-3 py-1 text-2xs font-bold shrink-0">
                        {m.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 03: Bright Marigold — Single Owner Per Task */}
              <div
                className="absolute inset-0 overflow-hidden rounded-3xl bg-joy-marigold text-joy-ink p-4 sm:p-6 shadow-tactile-float flex flex-col justify-between gap-2 sm:gap-3 will-change-transform"
                style={{
                  transform:
                    "translate3d(0, calc(var(--s2-y, 150%) + var(--s2-shift, 0px)), 0) scale(var(--s2-s, 1)) rotate(var(--s2-r, -1.5deg))",
                }}
              >
                <div className="flex items-center justify-between text-xs font-bold opacity-85">
                  <span>03 / One Clear Owner</span>
                  <span className="rounded-full bg-joy-ink text-joy-marigold px-3 py-1">
                    Urgent priority
                  </span>
                </div>

                <div className="rounded-2xl bg-joy-white p-5 shadow-tactile-card space-y-4">
                  <h3 className="font-heading text-lg sm:text-2xl font-bold leading-snug text-joy-ink">
                    Prepare Friday presentation deck &amp; talking points
                  </h3>
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-joy-line text-xs">
                    <div>
                      <span className="block text-joy-soft text-2xs">Owner</span>
                      <span className="font-bold text-joy-ink">Alex Rivera</span>
                    </div>
                    <div>
                      <span className="block text-joy-soft text-2xs">Due date</span>
                      <span className="font-bold text-joy-coral">Tomorrow, 4 PM</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 04: Vivid Emerald — Automatic Activity Trail */}
              <div
                className="absolute inset-0 overflow-hidden rounded-3xl bg-joy-emerald text-joy-white p-4 sm:p-6 shadow-tactile-float flex flex-col justify-between gap-2 sm:gap-3 will-change-transform"
                style={{
                  transform:
                    "translate3d(0, var(--s3-y, 150%), 0) rotate(var(--s3-r, 1.5deg))",
                }}
              >
                <div className="flex items-center justify-between text-xs font-semibold opacity-95">
                  <span>04 / Automatic Activity Trail</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-joy-white/20 px-3 py-1">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    Live sync
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { time: "Just now", text: "Sarah moved Client Proposal to Reviewing" },
                    { time: "14m ago", text: "Maya checked off Homepage Hero Cards" },
                    { time: "1h ago", text: "Prasetyo invited Alex to Spring Launch" },
                  ].map((ev) => (
                    <div
                      key={ev.time}
                      className="rounded-2xl bg-joy-white/15 p-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm"
                    >
                      <span className="font-semibold">{ev.text}</span>
                      <span className="text-2xs opacity-80 shrink-0">{ev.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
