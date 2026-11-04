"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FolderKanban,
  Settings,
  ShieldCheck,
} from "lucide-react"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"

export interface SidebarProject {
  id: string
  name: string
  progressPercent?: number
}

interface SidebarProps {
  className?: string
  projects?: SidebarProject[]
  onNavigate?: () => void
}

const navItems = [
  {
    title: "Dashboard",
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

export function Sidebar({ className = "", projects = [], onNavigate }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        "flex h-full w-64 flex-col border-r border-border/50 bg-card/60 backdrop-blur-md p-4 transition-colors",
        className
      )}
    >
      {/* Header Logo */}
      <div className="flex items-center justify-between px-2 py-3 mb-3">
        <Link href="/" onClick={onNavigate} className="inline-flex items-center transition-opacity hover:opacity-90">
          <Logo />
        </Link>
      </div>

      {/* Main Navigation */}
      <div className="space-y-1">
        <div className="px-3 py-1.5 text-[10px] font-semibold font-mono uppercase tracking-wider text-muted-foreground/70">
          Menu
        </div>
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
                "flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium transition-all",
                isActive
                  ? "bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 font-semibold"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4 transition-colors",
                  isActive ? "text-indigo-600 dark:text-indigo-400" : "text-muted-foreground"
                )}
              />
              <span>{item.title}</span>
            </Link>
          )
        })}
      </div>

      {/* Recent Boards Subsection (Direct 1-Click Board Switcher) */}
      {projects.length > 0 && (
        <div className="mt-5 space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-semibold font-mono uppercase tracking-wider text-muted-foreground/70 flex items-center justify-between">
            <span>Recent Boards</span>
            <Link
              href="/projects"
              onClick={onNavigate}
              className="text-[10px] lowercase text-muted-foreground hover:text-foreground font-sans transition-colors"
            >
              see all
            </Link>
          </div>
          <div className="space-y-0.5">
            {projects.slice(0, 5).map((project) => {
              const isProjectActive = pathname === `/projects/${project.id}`

              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-1.5 text-xs transition-all group",
                    isProjectActive
                      ? "bg-accent text-foreground font-semibold"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full shrink-0 transition-all",
                        isProjectActive
                          ? "bg-indigo-600 dark:bg-indigo-400 ring-2 ring-indigo-500/30"
                          : "bg-muted-foreground/40 group-hover:bg-indigo-500"
                      )}
                    />
                    <span className="truncate">{project.name}</span>
                  </div>
                  {project.progressPercent !== undefined && (
                    <span className="text-[10px] font-mono text-muted-foreground/60 shrink-0">
                      {project.progressPercent}%
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Workspace Status Pill */}
      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-border/60 bg-muted/20 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="truncate font-medium text-foreground">All systems operational</span>
          </div>
          <ShieldCheck className="w-3.5 h-3.5 text-muted-foreground/60 shrink-0" />
        </div>
      </div>
    </aside>
  )
}
