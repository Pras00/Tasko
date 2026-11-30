"use client"

import * as React from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { ArrowUpRight } from "lucide-react"
import { TaskoMark } from "@/components/logo"
import { useStage } from "@/hooks/use-stage"
import { scrollToChapter } from "@/lib/scroll/engine"

const staticCloseChoreography = () => ({})

export function CloseSection() {
  const { data: session } = useSession()
  const sectionRef = React.useRef<HTMLElement>(null)
  const isLoggedIn = Boolean(session?.user)

  useStage(sectionRef, staticCloseChoreography, {
    id: "start",
    surface: "light",
  })

  return (
    <section
      ref={sectionRef}
      id="start"
      className="relative z-40 bg-joy-white text-joy-ink"
    >
      {/* Bold Typographic Finale */}
      <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h2 className="joy-display-hero text-joy-ink">
              Ready to enjoy your to-do list
              <span className="text-joy-coral">?</span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-6 lg:pb-2">
            <p className="text-sm sm:text-base leading-relaxed text-joy-muted max-w-md">
              Build your first board in thirty seconds, or sign in with the
              one-click demo account to explore a populated sprint right away.
            </p>

            <div className="flex flex-wrap gap-3">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-joy-coral hover:bg-joy-coral-hover text-joy-white px-7 py-3.5 text-sm font-bold transition-colors"
                  >
                    <span>Go to your board</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-joy-ink/20 hover:border-joy-ink text-joy-ink px-6 py-3.5 text-sm font-semibold transition-colors"
                  >
                    <span>View projects</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-joy-coral hover:bg-joy-coral-hover text-joy-white px-7 py-3.5 text-sm font-bold transition-colors"
                  >
                    <span>Start your free board</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-joy-ink/20 hover:border-joy-ink text-joy-ink px-6 py-3.5 text-sm font-semibold transition-colors"
                  >
                    <span>Try instant demo</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Dark Footer */}
      <footer className="bg-joy-night text-joy-white">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12 pt-14 sm:pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-joy-night-line">
            <div className="md:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <TaskoMark tone="light" className="h-7 w-7" />
                <span className="font-heading text-2xl font-extrabold tracking-tight">
                  tasko<span className="text-joy-coral">.</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-joy-white/60 max-w-sm">
                One bright, focused Kanban workspace for teams and individuals
                to organize projects, share roles, and catch deadlines early.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <h3 className="text-joy-white/45 font-medium">Workspace</h3>
              <ul className="space-y-2.5 text-joy-white/85">
                <li>
                  <Link
                    href="/register"
                    className="hover:text-joy-coral transition-colors"
                  >
                    Create free account
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="hover:text-joy-coral transition-colors"
                  >
                    Log in &amp; instant demo
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dashboard"
                    className="hover:text-joy-coral transition-colors"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects"
                    className="hover:text-joy-coral transition-colors"
                  >
                    Projects
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm">
              <h3 className="text-joy-white/45 font-medium">Chapters</h3>
              <ul className="space-y-2.5 text-joy-white/85">
                <li>
                  <a
                    href="#overview"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToChapter("overview")
                    }}
                    className="hover:text-joy-coral transition-colors"
                  >
                    Overview
                  </a>
                </li>
                <li>
                  <a
                    href="#workflow"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToChapter("workflow")
                    }}
                    className="hover:text-joy-coral transition-colors"
                  >
                    Interactive Kanban board
                  </a>
                </li>
                <li>
                  <a
                    href="#teams"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToChapter("teams")
                    }}
                    className="hover:text-joy-coral transition-colors"
                  >
                    Workspaces &amp; team roles
                  </a>
                </li>
                <li>
                  <a
                    href="#deadlines"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToChapter("deadlines")
                    }}
                    className="hover:text-joy-coral transition-colors"
                  >
                    Morning Focus Queue
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p
              aria-hidden="true"
              className="joy-wordmark text-joy-white/10 select-none"
            >
              tasko<span className="text-joy-coral/40">.</span>
            </p>
            <p className="text-xs text-joy-white/45 sm:pb-2">
              &copy; {new Date().getFullYear()} Tasko. Built for focused teams.
            </p>
          </div>
        </div>
      </footer>
    </section>
  )
}
