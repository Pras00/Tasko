"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { KanbanBoard } from "@/components/kanban/kanban-board"
import { CreateTaskDialog } from "@/components/kanban/create-task-dialog"
import { ManageMembersDialog } from "@/components/projects/manage-members-dialog"
import {
  FolderKanban,
  Search,
  Filter,
  Plus,
  ArrowLeft,
  Trash2,
} from "lucide-react"
import { deleteProject } from "@/actions/project-actions"
import { toast } from "sonner"
import type { ProjectDetail, TaskPriority } from "@/types"
import { isTaskPriority, PROJECT_ROLES, TASK_PRIORITIES } from "@/lib/constants"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"

interface ProjectDetailViewProps {
  project: ProjectDetail
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = React.useState("")
  const [priorityFilter, setPriorityFilter] = React.useState<TaskPriority | "ALL">("ALL")
  const [assigneeFilter, setAssigneeFilter] = React.useState("ALL")

  const roleMeta = PROJECT_ROLES.find((r) => r.id === project.currentUserRole)
  const isOwner = project.currentUserRole === "OWNER"

  const completedCount = project.tasks.filter((t) => t.status === "DONE").length
  const totalCount = project.tasks.length
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const [deleteConfirmOpen, setDeleteConfirmOpen] = React.useState(false)
  const [isDeleting, setIsDeleting] = React.useState(false)

  const handleDeleteConfirm = async () => {
    try {
      setIsDeleting(true)
      const res = await deleteProject(project.id)
      if (res.success) {
        toast.success(res.message)
        setDeleteConfirmOpen(false)
        router.push("/projects")
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("Failed to delete project")
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <FolderKanban className="w-5 h-5" />
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">{project.name}</h1>
              <Badge
                variant="outline"
                className={`text-micro font-mono px-2 py-0.5 rounded-md ${roleMeta?.badgeClass}`}
              >
                {project.currentUserRole}
              </Badge>
            </div>
            {project.description && (
              <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                {project.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <ManageMembersDialog
              projectId={project.id}
              members={project.members}
              currentUserRole={project.currentUserRole}
              ownerId={project.ownerId}
            />

            <CreateTaskDialog
              projectId={project.id}
              members={project.members}
              trigger={
                <Button size="sm" className="rounded-xl text-xs font-semibold gap-1.5 h-9">
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Task</span>
                </Button>
              }
            />

            {isOwner && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDeleteConfirmOpen(true)}
                className="rounded-xl h-9 w-9 text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                title="Delete Project"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>
              <strong className="text-foreground font-mono tabular-nums">{totalCount}</strong> tasks
            </span>
            <span className="text-border">&bull;</span>
            <span>
              <strong className="text-foreground font-mono tabular-nums">{completedCount}</strong> completed
            </span>
            <span className="text-border">&bull;</span>
            <span>
              <strong className="text-foreground font-mono tabular-nums">{project.members.length}</strong> members
            </span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-48">
            <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-mono tabular-nums font-semibold text-foreground">{progressPercent}%</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-card/60 p-2.5 rounded-xl border border-border/70">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 h-8 rounded-lg text-xs bg-background"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0 font-medium">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </div>

          <select
            value={priorityFilter}
            onChange={(e) => {
              const val = e.target.value
              if (val === "ALL" || isTaskPriority(val)) {
                setPriorityFilter(val)
              }
            }}
            className="rounded-lg border border-border/70 bg-background px-2.5 py-1 text-xs font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shrink-0"
          >
            <option value="ALL">All Priorities</option>
            {TASK_PRIORITIES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>

          <select
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            className="rounded-lg border border-border/70 bg-background px-2.5 py-1 text-xs font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shrink-0"
          >
            <option value="ALL">All Assignees</option>
            <option value="UNASSIGNED">Unassigned</option>
            {project.members.map((m) => (
              <option key={m.userId} value={m.userId}>
                {m.user.name || m.user.email}
              </option>
            ))}
          </select>

          {(searchQuery || priorityFilter !== "ALL" || assigneeFilter !== "ALL") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setPriorityFilter("ALL")
                setAssigneeFilter("ALL")
              }}
              className="text-xs text-muted-foreground hover:text-foreground p-1 h-auto shrink-0"
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      <KanbanBoard
        projectId={project.id}
        initialTasks={project.tasks}
        members={project.members}
        filterQuery={searchQuery}
        filterPriority={priorityFilter}
        filterAssignee={assigneeFilter}
      />

      <ConfirmDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        title="Delete Project"
        description={
          <>
            Are you sure you want to delete <strong className="text-foreground font-semibold">&ldquo;{project.name}&rdquo;</strong>? This action cannot be undone and will permanently remove all associated tasks and member assignments.
          </>
        }
        confirmText="Delete Project"
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  )
}
