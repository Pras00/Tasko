"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { KanbanBoard } from "@/components/kanban/kanban-board"
import { CreateTaskDialog } from "@/components/kanban/create-task-dialog"
import { ManageMembersDialog } from "@/components/projects/manage-members-dialog"
import { EditProjectDialog } from "@/components/projects/edit-project-dialog"
import {
  Search,
  Filter,
  Plus,
  ArrowLeft,
  Trash2,
  Pencil,
  LogOut,
} from "lucide-react"
import { deleteProject } from "@/actions/project-actions"
import { leaveProject } from "@/actions/member-actions"
import { toast } from "sonner"
import type { ProjectDetail, TaskPriority } from "@/types"
import {
  isTaskPriority,
  PROJECT_ROLES,
  TASK_PRIORITIES,
} from "@/lib/constants"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"

interface ProjectDetailViewProps {
  project: ProjectDetail
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = React.useState("")
  const [priorityFilter, setPriorityFilter] = React.useState<
    TaskPriority | "ALL"
  >("ALL")
  const [assigneeFilter, setAssigneeFilter] = React.useState("ALL")

  const roleMeta = PROJECT_ROLES.find((r) => r.id === project.currentUserRole)
  const isOwner = project.currentUserRole === "OWNER"
  const canEditProject =
    project.currentUserRole === "OWNER" || project.currentUserRole === "ADMIN"

  const completedCount = project.tasks.filter((t) => t.status === "DONE").length
  const totalCount = project.tasks.length
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const [editOpen, setEditOpen] = React.useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = React.useState(false)
  const [leaveConfirmOpen, setLeaveConfirmOpen] = React.useState(false)
  const [isDeleting, setIsDeleting] = React.useState(false)
  const [isLeaving, setIsLeaving] = React.useState(false)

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

  const handleLeaveConfirm = async () => {
    try {
      setIsLeaving(true)
      const res = await leaveProject(project.id)
      if (res.success) {
        toast.success(res.message)
        setLeaveConfirmOpen(false)
        router.push("/projects")
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("Failed to leave project")
    } finally {
      setIsLeaving(false)
    }
  }

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    priorityFilter !== "ALL" ||
    assigneeFilter !== "ALL"

  return (
    <div className="space-y-6 pb-12">
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Crisp Project Header Card */}
      <div className="rounded-3xl border border-border bg-card p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                {project.name}
              </h1>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${roleMeta?.badgeClass}`}
              >
                {roleMeta?.label ?? project.currentUserRole}
              </span>
            </div>
            {project.description && (
              <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                {project.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <ManageMembersDialog
              projectId={project.id}
              members={project.members}
              currentUserRole={project.currentUserRole}
              ownerId={project.ownerId}
            />

            {canEditProject && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditOpen(true)}
                className="rounded-full text-xs font-semibold gap-1.5 h-9 px-3.5 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit</span>
              </Button>
            )}

            <CreateTaskDialog
              projectId={project.id}
              members={project.members}
              trigger={
                <Button
                  size="sm"
                  className="rounded-full bg-joy-coral hover:bg-joy-coral-hover text-joy-white text-xs font-semibold gap-1.5 h-9 px-4 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>New task</span>
                </Button>
              }
            />

            {isOwner ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDeleteConfirmOpen(true)}
                className="rounded-full h-9 w-9 text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                title="Delete project"
                aria-label="Delete project"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLeaveConfirmOpen(true)}
                className="rounded-full h-9 px-3 text-xs font-semibold text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10 gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Leave</span>
              </Button>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-3 flex-wrap">
            <span>
              <strong className="text-foreground tabular font-bold">
                {totalCount}
              </strong>{" "}
              {totalCount === 1 ? "task" : "tasks"}
            </span>
            <span className="text-border">&bull;</span>
            <span>
              <strong className="text-foreground tabular font-bold">
                {completedCount}
              </strong>{" "}
              done
            </span>
            <span className="text-border">&bull;</span>
            <span>
              <strong className="text-foreground tabular font-bold">
                {project.members.length}
              </strong>{" "}
              {project.members.length === 1 ? "member" : "members"}
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-56">
            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-joy-emerald rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-sm tabular font-bold text-foreground">
              {progressPercent}%
            </span>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-card p-3 rounded-2xl border border-border">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Filter tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-9 rounded-full text-sm bg-background border-border"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Filter className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Filter:</span>
          </div>

          <select
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(e) => {
              const val = e.target.value
              setPriorityFilter(
                val === "ALL" || !isTaskPriority(val) ? "ALL" : val
              )
            }}
            className="h-9 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-joy-coral/25 cursor-pointer"
          >
            <option value="ALL">All priorities</option>
            {TASK_PRIORITIES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by assignee"
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            className="h-9 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-joy-coral/25 cursor-pointer"
          >
            <option value="ALL">Everyone</option>
            <option value="UNASSIGNED">Unassigned</option>
            {project.members.map((m) => (
              <option key={m.userId} value={m.userId}>
                {m.user.name || m.user.email}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("")
                setPriorityFilter("ALL")
                setAssigneeFilter("ALL")
              }}
              className="text-xs font-semibold text-joy-coral hover:underline px-2 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Interactive Kanban Board */}
      <KanbanBoard
        projectId={project.id}
        initialTasks={project.tasks}
        members={project.members}
        filterQuery={searchQuery}
        filterPriority={priorityFilter}
        filterAssignee={assigneeFilter}
      />

      <EditProjectDialog
        projectId={project.id}
        initialName={project.name}
        initialDescription={project.description}
        open={editOpen}
        onOpenChange={setEditOpen}
      />

      <ConfirmDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        title="Delete Project"
        description={
          <>
            Are you sure you want to delete{" "}
            <strong className="text-foreground font-semibold">
              &ldquo;{project.name}&rdquo;
            </strong>
            ? All tasks and members in this board will be permanently removed.
          </>
        }
        confirmText="Delete project"
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
      />

      <ConfirmDialog
        open={leaveConfirmOpen}
        onOpenChange={setLeaveConfirmOpen}
        title="Leave Project"
        description={
          <>
            Are you sure you want to leave{" "}
            <strong className="text-foreground font-semibold">
              &ldquo;{project.name}&rdquo;
            </strong>
            ? Any tasks assigned to you will be unassigned.
          </>
        }
        confirmText="Leave project"
        isLoading={isLeaving}
        onConfirm={handleLeaveConfirm}
      />
    </div>
  )
}
