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

      if (
        (e.key === "k" && (e.metaKey || e.ctrlKey)) ||
        (e.key === "/" && !isEditable)
      ) {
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
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center justify-between w-48 sm:w-72 h-10 px-4 rounded-full border border-border bg-card hover:border-joy-coral/40 text-sm text-muted-foreground transition-colors cursor-pointer group"
      >
        <div className="flex items-center gap-2.5 truncate">
          <Search className="w-4 h-4 text-muted-foreground group-hover:text-joy-coral transition-colors shrink-0" />
          <span className="truncate">Search boards...</span>
        </div>
        <kbd className="hidden sm:inline-flex h-5 select-none items-center rounded-md border border-border bg-muted px-1.5 font-mono text-2xs text-muted-foreground font-medium">
          Ctrl K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg p-0 gap-0 overflow-hidden rounded-3xl border-border bg-card shadow-2xl">
          <DialogHeader className="p-3.5 border-b border-border">
            <DialogTitle className="sr-only">Quick Search</DialogTitle>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 pointer-events-none" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a board or page..."
                className="pl-10 pr-4 h-10 border-none bg-transparent shadow-none text-sm focus-visible:ring-0 placeholder:text-muted-foreground/60"
                autoFocus
              />
            </div>
          </DialogHeader>

          <div className="max-h-80 overflow-y-auto p-3 space-y-4">
            <div>
              <div className="px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                Pages
              </div>
              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => handleSelect("/dashboard")}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-foreground hover:bg-accent transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <LayoutDashboard className="w-4 h-4 text-joy-coral" />
                    <span className="font-medium">Home</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelect("/projects")}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-foreground hover:bg-accent transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <FolderKanban className="w-4 h-4 text-joy-cobalt" />
                    <span className="font-medium">All Projects</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelect("/settings")}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-foreground hover:bg-accent transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Settings className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">Settings</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                </button>
              </div>
            </div>

            {filteredProjects.length > 0 && (
              <div>
                <div className="px-2.5 py-1 text-xs font-semibold text-muted-foreground flex items-center justify-between">
                  <span>Your Boards</span>
                  <span className="font-normal">{filteredProjects.length}</span>
                </div>
                <div className="space-y-0.5">
                  {filteredProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => handleSelect(`/projects/${project.id}`)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-foreground hover:bg-accent transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Kanban className="w-4 h-4 text-joy-coral shrink-0" />
                        <span className="truncate font-medium">
                          {project.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {project.progressPercent !== undefined && (
                          <span className="text-xs tabular text-muted-foreground">
                            {project.progressPercent}%
                          </span>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-2.5 bg-muted/60 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
            <span>Press ESC to close</span>
            <button
              type="button"
              onClick={() => handleSelect("/projects")}
              className="hover:text-joy-coral font-medium transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New project</span>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
