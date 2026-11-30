"use client"

import * as React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Calendar,
  MoreVertical,
  AlertCircle,
  Pencil,
  Trash2,
} from "lucide-react"
import type { ProjectMemberWithUser, TaskItem, TaskStatus } from "@/types"
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/constants"
import { getInitials } from "@/lib/utils"
import { updateTaskStatusAndOrder, deleteTask } from "@/actions/task-actions"
import { toast } from "sonner"
import { EditTaskDialog } from "@/components/kanban/edit-task-dialog"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"

interface TaskCardProps {
  task: TaskItem
  members: ProjectMemberWithUser[]
  isDragging?: boolean
}

export function TaskCard({ task, members, isDragging }: TaskCardProps) {
  const [editOpen, setEditOpen] = React.useState(false)

  const priorityMeta = TASK_PRIORITIES.find((p) => p.id === task.priority)

  const now = new Date()
  const deadlineDate = task.deadline ? new Date(task.deadline) : null
  const isOverdue = deadlineDate
    ? deadlineDate.getTime() < now.getTime() && task.status !== "DONE"
    : false
  const isDueSoon =
    deadlineDate && !isOverdue && task.status !== "DONE"
      ? deadlineDate.getTime() - now.getTime() < 48 * 60 * 60 * 1000
      : false

  const assigneeInitials = getInitials(task.assignee?.name, "U")

  const [deleteConfirmOpen, setDeleteConfirmOpen] = React.useState(false)
  const [isDeleting, setIsDeleting] = React.useState(false)

  const handleQuickStatusChange = async (newStatus: TaskStatus) => {
    try {
      const res = await updateTaskStatusAndOrder(task.id, newStatus, task.order)
      if (res.success) {
        const label =
          TASK_STATUSES.find((s) => s.id === newStatus)?.title ?? newStatus
        toast.success(`Moved to ${label}`)
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("Failed to move task")
    }
  }

  const handleDeleteConfirm = async () => {
    try {
      setIsDeleting(true)
      const res = await deleteTask(task.id)
      if (res.success) {
        toast.success(res.message)
        setDeleteConfirmOpen(false)
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("Failed to delete task")
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <div
        className={`group relative rounded-2xl border bg-card p-4 select-none touch-manipulation transition-all duration-150 ${
          isDragging
            ? "border-joy-coral shadow-xl ring-2 ring-joy-coral/35 cursor-grabbing scale-102 rotate-1 z-50"
            : "border-border hover:border-joy-coral/40 hover:shadow-xs cursor-grab active:cursor-grabbing"
        }`}
      >
        {/* Header: Priority Pill & Quick Menu */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-2xs font-semibold shrink-0 ${priorityMeta?.badgeClass}`}
          >
            {priorityMeta?.label ?? task.priority}
          </span>

          <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 rounded-full hover:bg-accent text-muted-foreground cursor-pointer"
                    aria-label="Task actions"
                  />
                }
              >
                <MoreVertical className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-44 rounded-2xl border-border text-sm p-1.5"
              >
                <DropdownMenuItem
                  onClick={() => setEditOpen(true)}
                  className="cursor-pointer gap-2 rounded-xl"
                >
                  <Pencil className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>Edit task</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator />
                <div className="px-2 py-1 text-2xs font-semibold text-muted-foreground">
                  Move to
                </div>
                {TASK_STATUSES.filter((s) => s.id !== task.status).map((s) => (
                  <DropdownMenuItem
                    key={s.id}
                    onClick={() => handleQuickStatusChange(s.id)}
                    className="cursor-pointer gap-2 rounded-xl"
                  >
                    <span className={`h-2 w-2 rounded-full ${s.dotClass}`} />
                    <span>{s.title}</span>
                  </DropdownMenuItem>
                ))}

                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => setDeleteConfirmOpen(true)}
                  className="cursor-pointer gap-2 rounded-xl text-rose-600 focus:text-rose-600 focus:bg-rose-500/10"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Task Title */}
        <h4
          onClick={() => setEditOpen(true)}
          className={`text-sm font-semibold leading-snug cursor-pointer hover:text-joy-coral transition-colors ${
            task.status === "DONE"
              ? "line-through text-muted-foreground"
              : "text-foreground"
          }`}
        >
          {task.title}
        </h4>

        {/* Task Description Preview */}
        {task.description && (
          <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        )}

        {/* Footer: Deadline & Assignee */}
        <div className="mt-3.5 flex items-center justify-between pt-2.5 border-t border-border/60 text-xs text-muted-foreground">
          {deadlineDate ? (
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-2xs tabular font-semibold ${
                isOverdue
                  ? "bg-joy-coral/12 text-joy-coral"
                  : isDueSoon
                    ? "bg-joy-marigold/18 text-joy-marigold-ink dark:text-amber-300"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {isOverdue ? (
                <AlertCircle className="w-3 h-3 shrink-0" />
              ) : (
                <Calendar className="w-3 h-3 shrink-0" />
              )}
              <span>
                {deadlineDate.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          ) : (
            <div />
          )}

          {task.assignee ? (
            <div
              className="flex items-center gap-1.5"
              title={`Assigned to ${task.assignee.name || task.assignee.email}`}
            >
              <Avatar className="h-6 w-6 rounded-full ring-1 ring-border">
                <AvatarImage src={task.assignee.image || ""} />
                <AvatarFallback className="bg-joy-coral/15 text-joy-coral text-2xs font-bold rounded-full">
                  {assigneeInitials}
                </AvatarFallback>
              </Avatar>
            </div>
          ) : (
            <span className="text-2xs text-muted-foreground/70">Unassigned</span>
          )}
        </div>
      </div>

      <EditTaskDialog
        task={task}
        members={members}
        open={editOpen}
        onOpenChange={setEditOpen}
      />

      <ConfirmDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        title="Delete Task"
        description={
          <>
            Are you sure you want to delete{" "}
            <strong className="text-foreground font-semibold">
              &ldquo;{task.title}&rdquo;
            </strong>
            ? This action cannot be undone.
          </>
        }
        confirmText="Delete task"
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
      />
    </>
  )
}
