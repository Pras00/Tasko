"use client"

import * as React from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { ArrowUpRight } from "lucide-react"
import { TaskoMark } from "@/components/logo"
import { UserNav } from "@/components/layout/user-nav"
import {
  scrollToChapter,
  stopCalmTour,
  subscribeActiveAct,
  subscribeTourState,
  toggleCalmTour,
  type ActiveActSnapshot,
} from "@/lib/scroll/engine"

const CHAPTERS = [
  { id: "overview", label: "Overview" },
  { id: "workflow", label: "Board" },
  { id: "teams", label: "Workflow" },
  { id: "deadlines", label: "Focus" },
  { id: "start", label: "Start" },
] as const

export function LandingNav() {
  const { data: session } = useSession()
  const [act, setAct] = React.useState<ActiveActSnapshot>({
    id: "overview",
    surface: "light",
    scrolled: false,
  })
  const [touring, setTouring] = React.useState(false)

  React.useEffect(() => {
    const unsubAct = subscribeActiveAct(setAct)
    const unsubTour = subscribeTourState(setTouring)
    return () => {
      unsubAct()
      unsubTour()
    }
  }, [])

  const isDark = act.surface === "dark"

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          act.scrolled
            ? isDark
              ? "bg-joy-night/85 text-joy-white backdrop-blur-md"
              : "bg-joy-white/85 text-joy-ink backdrop-blur-md"
            : isDark
              ? "bg-transparent text-joy-white"
              : "bg-transparent text-joy-ink"
        }`}
      >
        <div className="mx-auto flex h-15 sm:h-16 w-full max-w-editorial items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Signature Geometric Brand Mark + Typographic Wordmark */}
          <Link
            href="#overview"
            onClick={(e) => {
              e.preventDefault()
              scrollToChapter("overview")
            }}
            className="inline-flex items-center gap-2.5 group"
          >
            <TaskoMark
              tone={isDark ? "light" : "ink"}
              className="h-7 w-7 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight">
              tasko<span className="text-joy-coral">.</span>
            </span>
          </Link>

          {/* Clean Unboxed Navigation Links */}
          <nav
            aria-label="Page sections"
            className="hidden md:flex items-center gap-8 text-xs font-medium"
          >
            {CHAPTERS.slice(1, 4).map((chapter) => {
              const active = act.id === chapter.id
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToChapter(chapter.id)
                  }}
                  className={`transition-colors ${
                    active
                      ? "text-joy-coral font-semibold"
                      : isDark
                        ? "text-joy-white/65 hover:text-joy-white"
                        : "text-joy-muted hover:text-joy-ink"
                  }`}
                >
                  {chapter.label}
                </a>
              )
            })}
          </nav>

          {/* Minimal Editorial Actions */}
          <div className="flex items-center gap-4 sm:gap-5 text-xs font-medium">
            <button
              type="button"
              onClick={() => toggleCalmTour(18000)}
              className={`hidden sm:inline-flex items-center gap-2 transition-colors cursor-pointer ${
                touring
                  ? "text-joy-coral font-semibold"
                  : isDark
                    ? "text-joy-white/70 hover:text-joy-white"
                    : "text-joy-muted hover:text-joy-ink"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  touring ? "bg-joy-coral animate-ping" : "bg-joy-coral"
                }`}
              />
              <span>{touring ? "Stop tour" : "Auto-tour"}</span>
            </button>

            {session?.user ? (
              <div className="flex items-center gap-2.5">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-full bg-joy-coral hover:bg-joy-coral-hover text-joy-white px-4 py-2 font-semibold transition-colors"
                >
                  <span>Open board</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <UserNav surface={isDark ? "dark" : "light"} />
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`transition-colors ${
                    isDark
                      ? "text-joy-white/75 hover:text-joy-white"
                      : "text-joy-muted hover:text-joy-ink"
                  }`}
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-semibold transition-colors ${
                    isDark
                      ? "bg-joy-coral hover:bg-joy-coral-hover text-joy-white"
                      : "bg-joy-ink hover:bg-joy-coral text-joy-white"
                  }`}
                >
                  <span>Start free</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Subtle Auto-Tour Control Bar */}
      {touring && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-full bg-joy-ink text-joy-white px-4 py-2 text-xs shadow-tactile-float">
          <span className="h-2 w-2 rounded-full bg-joy-coral animate-pulse" />
          <span>Auto-tour active — scroll or press any key to pause</span>
          <button
            type="button"
            onClick={stopCalmTour}
            className="rounded-full bg-joy-white/15 hover:bg-joy-white/25 px-2.5 py-0.5 font-semibold transition-colors cursor-pointer"
          >
            Stop
          </button>
        </div>
      )}
    </>
  )
}
