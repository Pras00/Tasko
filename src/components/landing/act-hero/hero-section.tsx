"use client"

import * as React from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { ArrowDown, ArrowUpRight, Check } from "lucide-react"
import { useStage } from "@/hooks/use-stage"
import { scrollToChapter } from "@/lib/scroll/engine"
import { heroChoreography } from "./choreography"

const VIBRANT_CARDS = [
  {
    id: "v-coral",
    tag: "Design",
    title: "Refresh homepage hero & color cards",
    owner: "Maya",
    when: "Today",
    bgClass: "bg-joy-coral text-joy-white",
    pillClass: "bg-joy-white/20 text-joy-white",
    dividerClass: "border-joy-white/25",
    checkIdle: "border-joy-white/50 text-transparent hover:border-joy-white",
    checkDone: "border-joy-white bg-joy-white text-joy-coral",
    fanClass: "hero-fan-0",
  },
  {
    id: "v-marigold",
    tag: "Client",
    title: "Prepare Friday presentation deck",
    owner: "Alex",
    when: "Tomorrow",
    bgClass: "bg-joy-marigold text-joy-ink",
    pillClass: "bg-joy-ink/12 text-joy-ink",
    dividerClass: "border-joy-ink/15",
    checkIdle: "border-joy-ink/40 text-transparent hover:border-joy-ink",
    checkDone: "border-joy-ink bg-joy-ink text-joy-marigold",
    fanClass: "hero-fan-1",
  },
  {
    id: "v-cobalt",
    tag: "Team",
    title: "Book studio shoot & morning coffee",
    owner: "Sarah",
    when: "Thu, 10 AM",
    bgClass: "bg-joy-cobalt text-joy-white",
    pillClass: "bg-joy-white/20 text-joy-white",
    dividerClass: "border-joy-white/25",
    checkIdle: "border-joy-white/50 text-transparent hover:border-joy-white",
    checkDone: "border-joy-white bg-joy-white text-joy-cobalt",
    fanClass: "hero-fan-2",
  },
  {
    id: "v-emerald",
    tag: "Shipped",
    title: "Share launch schedule with everyone",
    owner: "Prasetyo",
    when: "Completed",
    bgClass: "bg-joy-emerald text-joy-white",
    pillClass: "bg-joy-white/20 text-joy-white",
    dividerClass: "border-joy-white/25",
    checkIdle: "border-joy-white/50 text-transparent hover:border-joy-white",
    checkDone: "border-joy-white bg-joy-white text-joy-emerald",
    fanClass: "hero-fan-3",
  },
] as const

export function HeroSection() {
  const { data: session } = useSession()
  const sectionRef = React.useRef<HTMLElement>(null)
  const [doneIds, setDoneIds] = React.useState<string[]>(["v-emerald"])
  const isLoggedIn = Boolean(session?.user)

  useStage(sectionRef, heroChoreography, {
    id: "overview",
    surface: "light",
    damping: 8,
  })

  const toggleCard = (id: string) => {
    setDoneIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section
      ref={sectionRef}
      id="overview"
      className="relative z-10 runway-hero bg-joy-white text-joy-ink"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden perspective-stage">
        <div className="relative mx-auto flex h-full w-full max-w-editorial flex-col justify-between px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-5 sm:pb-6">
          {/* Plane 2: Staggered Monumental Typography (splits left & right on scroll) */}
          <div
            className="relative z-10 pointer-events-none will-change-transform"
            style={{
              opacity: "var(--h-type-o, 1)",
              transform: "scale(var(--h-type-s, 1))",
            }}
          >
            <h1 className="joy-display-hero text-joy-ink select-none">
              <span
                className="block will-change-transform"
                style={{ transform: "translate3d(var(--h-l1-x, 0vw), 0, 0)" }}
              >
                Stop juggling
              </span>
              <span className="block sm:text-center text-joy-ink/90">
                everything
              </span>
              <span
                className="block sm:text-right will-change-transform"
                style={{ transform: "translate3d(var(--h-l3-x, 0vw), 0, 0)" }}
              >
                in your head<span className="text-joy-coral">.</span>
              </span>
            </h1>
          </div>

          {/* Mid-Scroll Reveal Caption (locks above the expanded 4 cards during Dwell 2) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-18 sm:top-22 z-15 px-5 sm:px-8 lg:px-12"
            style={{
              opacity: "var(--h-cap-o, 0)",
              transform: "translate3d(0, var(--h-cap-y, 1.5rem), 0)",
            }}
          >
            <div className="mx-auto max-w-editorial flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <p className="joy-display-lg text-joy-ink max-w-2xl">
                Every task, owner, and date — out in the open
                <span className="text-joy-coral">.</span>
              </p>
              <p className="text-xs sm:text-sm text-joy-muted max-w-xs">
                Tap any card to check it off, or keep scrolling to see them land
                on your live board.
              </p>
            </div>
          </div>

          {/* Plane 3: 3D Vibrant Card Fan (explodes from tight stack into 4 crisp full-width cards) */}
          <div className="relative z-20 will-change-transform hero-deck-stage">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {VIBRANT_CARDS.map((card, idx) => {
                const isDone = doneIds.includes(card.id)
                return (
                  <article
                    key={card.id}
                    className={`rounded-3xl p-4 sm:p-5 shadow-tactile-float will-change-transform flex flex-col justify-between gap-4 sm:gap-6 min-h-40 sm:min-h-48 ${card.fanClass} ${card.bgClass} ${
                      idx >= 2 ? "hidden sm:flex" : "flex"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-2xs font-semibold ${card.pillClass}`}
                      >
                        {card.tag}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleCard(card.id)}
                        aria-label={`Toggle ${card.title}`}
                        className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                          isDone ? card.checkDone : card.checkIdle
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </button>
                    </div>

                    <h2
                      className={`font-heading text-sm sm:text-lg font-bold leading-snug ${
                        isDone ? "line-through opacity-65" : ""
                      }`}
                    >
                      {card.title}
                    </h2>

                    <div
                      className={`pt-2.5 border-t flex items-center justify-between text-2xs sm:text-xs font-medium opacity-90 ${card.dividerClass}`}
                    >
                      <span>{card.owner}</span>
                      <span>{isDone ? "Done" : card.when}</span>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          {/* Plane 4: Clean Bottom Intro & CTAs (fades out early before cards lift) */}
          <div
            className="relative z-30 flex flex-col md:flex-row md:items-end justify-between gap-3 pt-3 border-t border-joy-line will-change-transform"
            style={{
              opacity: "var(--h-hud-o, 1)",
              transform: "translate3d(0, var(--h-hud-y, 0rem), 0)",
            }}
          >
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-joy-muted">
              Tasko turns scattered projects, teammates, and deadlines into one
              bright, simple board you actually enjoy opening.
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 rounded-full bg-joy-coral hover:bg-joy-coral-hover text-joy-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Go to your board</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-full border border-joy-ink/20 hover:border-joy-ink text-joy-ink px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>View projects</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 rounded-full bg-joy-coral hover:bg-joy-coral-hover text-joy-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Start your free board</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 rounded-full border border-joy-ink/20 hover:border-joy-ink text-joy-ink px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Try instant demo</span>
                  </Link>
                </>
              )}
              <button
                type="button"
                onClick={() => scrollToChapter("workflow")}
                className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-joy-muted hover:text-joy-ink pl-1 transition-colors cursor-pointer"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
