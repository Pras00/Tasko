"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FolderKanban,
  Settings,
} from "lucide-react"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"
import type { NavProject } from "@/types"

interface SidebarProps {
  className?: string
  projects?: NavProject[]
  onNavigate?: () => void
}

const navItems = [
  {
    title: "Home",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Projects",
    href: "/projects",
    icon: FolderKanban,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

const BOARD_DOTS = [
  "bg-joy-coral",
  "bg-joy-cobalt",
  "bg-joy-marigold",
  "bg-joy-emerald",
] as const

export function Sidebar({
  className = "",
  projects = [],
  onNavigate,
}: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        "flex h-full w-64 flex-col border-r border-sidebar-border bg-sidebar p-4 transition-colors",
        className
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-2 py-2.5 mb-5">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="inline-flex items-center transition-opacity hover:opacity-90"
        >
          <Logo size="md" />
        </Link>
      </div>

      {/* Main Navigation */}
      <nav aria-label="Workspace navigation" className="space-y-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href))
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-joy-coral/12 text-joy-coral font-semibold"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4 shrink-0 transition-colors",
                  isActive ? "text-joy-coral" : "text-muted-foreground"
                )}
              />
              <span>{item.title}</span>
            </Link>
          )
        })}
      </nav>

      {/* Quick Boards Switcher */}
      {projects.length > 0 && (
        <div className="mt-7 space-y-2">
          <div className="px-3.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              Your Boards
            </span>
            <Link
              href="/projects"
              onClick={onNavigate}
              className="text-xs font-medium text-muted-foreground hover:text-joy-coral transition-colors"
            >
              View all
            </Link>
          </div>
          <div className="space-y-0.5">
            {projects.slice(0, 6).map((project, idx) => {
              const isProjectActive = pathname === `/projects/${project.id}`
              const dotClass = BOARD_DOTS[idx % BOARD_DOTS.length]

              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-sm transition-colors group",
                    isProjectActive
                      ? "bg-accent text-foreground font-semibold"
                      : "text-muted-foreground hover:bg-accent/70 hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={cn(
                        "w-2 h-2 rounded-full shrink-0",
                        dotClass
                      )}
                    />
                    <span className="truncate">{project.name}</span>
                  </div>
                  {project.progressPercent !== undefined && (
                    <span className="text-xs tabular text-muted-foreground shrink-0">
                      {project.progressPercent}%
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Subtle Brand Accent Footer */}
      <div className="mt-auto pt-6 px-3.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-joy-coral" />
          <span className="h-2 w-2 rounded-full bg-joy-marigold" />
          <span className="h-2 w-2 rounded-full bg-joy-cobalt" />
          <span className="h-2 w-2 rounded-full bg-joy-emerald" />
        </div>
      </div>
    </aside>
  )
}
