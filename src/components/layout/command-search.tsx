"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Search,
  LayoutDashboard,
  FolderKanban,
  Settings,
  Plus,
  ArrowRight,
  Kanban,
} from "lucide-react"

import type { NavProject } from "@/types"

interface CommandSearchProps {
  projects?: NavProject[]
}

export function CommandSearch({ projects = [] }: CommandSearchProps) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = document.activeElement
      const isEditable =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)

      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !isEditable)) {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  )

  const handleSelect = (url: string) => {
    setOpen(false)
    setQuery("")
    router.push(url)
  }

  return (
    <>
      {/* Sleek Command Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center justify-between w-44 sm:w-64 h-9 px-3 rounded-xl border border-border/70 bg-muted/30 hover:bg-muted/60 hover:border-border text-xs text-muted-foreground transition-all cursor-pointer group shadow-2xs"
      >
        <div className="flex items-center gap-2 truncate">
          <Search className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
          <span className="truncate">Search or jump to...</span>
        </div>
        <div className="hidden sm:flex items-center gap-0.5">
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center rounded border border-border/80 bg-background px-1.5 font-mono text-micro text-muted-foreground font-semibold">
            Ctrl K
          </kbd>
        </div>
      </button>

      {/* Modern Command Palette Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg p-0 gap-0 overflow-hidden rounded-2xl border-border/80 bg-card shadow-2xl">
          <DialogHeader className="p-3 border-b border-border/60">
            <DialogTitle className="sr-only">Command Search Palette</DialogTitle>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 pointer-events-none" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or task..."
                className="pl-9 pr-4 h-10 border-none bg-transparent shadow-none text-xs focus-visible:ring-0 placeholder:text-muted-foreground/50"
                autoFocus
              />
            </div>
          </DialogHeader>

          {/* Command Items Section */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-3">
            {/* Navigation Group */}
            <div>
              <div className="px-2 py-1 text-micro font-semibold font-mono uppercase tracking-wider text-muted-foreground/70">
                Navigation
              </div>
              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => handleSelect("/dashboard")}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs text-foreground hover:bg-accent transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <LayoutDashboard className="w-4 h-4 text-primary" />
                    <span>Dashboard</span>
                  </div>
                  <ArrowRight className="w-3 h-3 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelect("/projects")}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs text-foreground hover:bg-accent transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FolderKanban className="w-4 h-4 text-indigo-500" />
                    <span>All Project Boards</span>
                  </div>
                  <ArrowRight className="w-3 h-3 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelect("/settings")}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs text-foreground hover:bg-accent transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Settings className="w-4 h-4 text-slate-500" />
                    <span>Workspace Settings</span>
                  </div>
                  <ArrowRight className="w-3 h-3 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                </button>
              </div>
            </div>

            {/* Quick Project Jump */}
            {filteredProjects.length > 0 && (
              <div>
                <div className="px-2 py-1 text-micro font-semibold font-mono uppercase tracking-wider text-muted-foreground/70 flex items-center justify-between">
                  <span>Projects</span>
                  <span className="text-micro font-normal">{filteredProjects.length} found</span>
                </div>
                <div className="space-y-0.5">
                  {filteredProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => handleSelect(`/projects/${project.id}`)}
                      className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs text-foreground hover:bg-accent transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Kanban className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        <span className="truncate font-medium">{project.name}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {project.progressPercent !== undefined && (
                          <span className="font-mono text-micro text-muted-foreground">
                            {project.progressPercent}%
                          </span>
                        )}
                        <ArrowRight className="w-3 h-3 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Palette Footer */}
          <div className="p-2.5 bg-muted/40 border-t border-border/60 flex items-center justify-between text-2xs font-mono text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <span>Navigation tip:</span>
              <kbd className="px-1 py-0.5 rounded bg-background border border-border/70 text-nano">ESC</kbd>
              <span>to exit</span>
            </div>
            <button
              type="button"
              onClick={() => handleSelect("/projects")}
              className="hover:text-primary transition-colors flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              <span>Create new</span>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
