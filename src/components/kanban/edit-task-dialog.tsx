"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { updateTask, deleteTask } from "@/actions/task-actions"
import { toast } from "sonner"
import { Trash2, Loader2 } from "lucide-react"
import type {
  ProjectMemberWithUser,
  TaskItem,
  TaskPriority,
  TaskStatus,
} from "@/types"
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/constants"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { CustomSelect } from "@/components/shared/custom-select"
import { CustomDatePicker } from "@/components/shared/custom-date-picker"

interface EditTaskDialogProps {
  task: TaskItem
  members: ProjectMemberWithUser[]
  open: boolean
  onOpenChange: (open: boolean) => void
}

const PRIORITY_DOTS: Record<TaskPriority, string> = {
  LOW: "bg-muted-foreground/50",
  MEDIUM: "bg-joy-cobalt",
  HIGH: "bg-joy-marigold",
  URGENT: "bg-joy-coral",
}

export function EditTaskDialog({
  task,
  members,
  open,
  onOpenChange,
}: EditTaskDialogProps) {
  const router = useRouter()
  const [title, setTitle] = React.useState(task.title)
  const [description, setDescription] = React.useState(task.description || "")
  const [status, setStatus] = React.useState<TaskStatus>(task.status)
  const [priority, setPriority] = React.useState<TaskPriority>(task.priority)
  const [assigneeId, setAssigneeId] = React.useState<string>(
    task.assigneeId || ""
  )
  const [deadline, setDeadline] = React.useState<string>(
    task.deadline ? new Date(task.deadline).toISOString().split("T")[0] : ""
  )
  const [isLoading, setIsLoading] = React.useState(false)
  const [isDeleting, setIsDeleting] = React.useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = React.useState(false)

  const [prevTask, setPrevTask] = React.useState(task)
  if (task !== prevTask) {
    setPrevTask(task)
    setTitle(task.title)
    setDescription(task.description || "")
    setStatus(task.status)
    setPriority(task.priority)
    setAssigneeId(task.assigneeId || "")
    setDeadline(
      task.deadline ? new Date(task.deadline).toISOString().split("T")[0] : ""
    )
  }

  const statusOptions = TASK_STATUSES.map((s) => ({
    value: s.id,
    label: s.title,
    dotClass: s.dotClass,
  }))

  const priorityOptions = TASK_PRIORITIES.map((p) => ({
    value: p.id,
    label: p.label,
    dotClass: PRIORITY_DOTS[p.id],
  }))

  const assigneeOptions = [
    { value: "", label: "Unassigned" },
    ...members.map((m) => ({
      value: m.userId,
      label: m.user.name || m.user.email,
    })),
  ]

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      toast.error("Please enter a task title")
      return
    }

    try {
      setIsLoading(true)
      const res = await updateTask(task.id, {
        title: title.trim(),
        description: description.trim() || undefined,
        status,
        priority,
        assigneeId: assigneeId || null,
        deadline: deadline || null,
      })

      if (res.success) {
        toast.success(res.message)
        onOpenChange(false)
        router.refresh()
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("Failed to update task")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteConfirm = async () => {
    try {
      setIsDeleting(true)
      const res = await deleteTask(task.id)

      if (res.success) {
        toast.success(res.message)
        setDeleteConfirmOpen(false)
        onOpenChange(false)
        router.refresh()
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg rounded-3xl p-5 sm:p-6 overflow-visible">
        <form onSubmit={handleUpdate} className="space-y-4 sm:space-y-5">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
              Edit task<span className="text-joy-coral">.</span>
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Update task details, stage, priority, owner, or due date.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 sm:space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="edit-title" className="text-sm font-semibold">
                Task title
              </Label>
              <Input
                id="edit-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="h-10 sm:h-11 rounded-xl text-sm"
                maxLength={200}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-desc" className="text-sm font-semibold">
                Description
              </Label>
              <textarea
                id="edit-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="flex min-h-16 sm:min-h-22 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-joy-coral/25 focus-visible:border-joy-coral transition-all"
                maxLength={2000}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-sm font-semibold">Stage</Label>
                <CustomSelect
                  value={status}
                  onChange={setStatus}
                  options={statusOptions}
                  ariaLabel="Task stage"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-sm font-semibold">Priority</Label>
                <CustomSelect
                  value={priority}
                  onChange={setPriority}
                  options={priorityOptions}
                  align="right"
                  ariaLabel="Task priority"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5 min-w-0">
                <Label className="text-sm font-semibold">Assignee</Label>
                <CustomSelect
                  value={assigneeId}
                  onChange={setAssigneeId}
                  options={assigneeOptions}
                  ariaLabel="Task assignee"
                />
              </div>

              <div className="space-y-1.5 min-w-0">
                <Label className="text-sm font-semibold">Due date</Label>
                <CustomDatePicker
                  value={deadline}
                  onChange={setDeadline}
                  placeholder="Pick a date"
                  ariaLabel="Task due date"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2 pt-3 border-t border-border/60">
            <Button
              type="button"
              variant="ghost"
              disabled={isDeleting}
              onClick={() => setDeleteConfirmOpen(true)}
              className="text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 gap-1.5 rounded-full h-10 px-4 cursor-pointer"
            >
              {isDeleting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
              <span>Delete task</span>
            </Button>

            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="rounded-full h-10 px-5 text-sm cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="rounded-full h-10 px-6 bg-joy-coral hover:bg-joy-coral-hover text-joy-white font-semibold text-sm gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Save changes</span>
                )}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>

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
    </Dialog>
  )
}
