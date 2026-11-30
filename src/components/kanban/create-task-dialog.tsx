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
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createTask } from "@/actions/task-actions"
import { toast } from "sonner"
import { Plus, Loader2 } from "lucide-react"
import type { ProjectMemberWithUser, TaskPriority, TaskStatus } from "@/types"
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/constants"
import { CustomSelect } from "@/components/shared/custom-select"
import { CustomDatePicker } from "@/components/shared/custom-date-picker"

interface CreateTaskDialogProps {
  projectId: string
  defaultStatus?: TaskStatus
  members: ProjectMemberWithUser[]
  trigger?: React.ReactElement
}

const PRIORITY_DOTS: Record<TaskPriority, string> = {
  LOW: "bg-muted-foreground/50",
  MEDIUM: "bg-joy-cobalt",
  HIGH: "bg-joy-marigold",
  URGENT: "bg-joy-coral",
}

export function CreateTaskDialog({
  projectId,
  defaultStatus = "TODO",
  members,
  trigger,
}: CreateTaskDialogProps) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [title, setTitle] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [status, setStatus] = React.useState<TaskStatus>(defaultStatus)
  const [priority, setPriority] = React.useState<TaskPriority>("MEDIUM")
  const [assigneeId, setAssigneeId] = React.useState<string>("")
  const [deadline, setDeadline] = React.useState<string>("")
  const [isLoading, setIsLoading] = React.useState(false)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      toast.error("Please enter a task title")
      return
    }

    try {
      setIsLoading(true)
      const res = await createTask(projectId, {
        title: title.trim(),
        description: description.trim() || undefined,
        status,
        priority,
        assigneeId: assigneeId || null,
        deadline: deadline || null,
      })

      if (res.success) {
        toast.success(res.message)
        setTitle("")
        setDescription("")
        setAssigneeId("")
        setDeadline("")
        setOpen(false)
        router.refresh()
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("Failed to create task")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen)
        if (isOpen) setStatus(defaultStatus)
      }}
    >
      <DialogTrigger
        render={
          trigger ?? (
            <Button
              size="sm"
              className="bg-joy-coral hover:bg-joy-coral-hover text-joy-white rounded-full gap-1.5 h-9 px-4 text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add task</span>
            </Button>
          )
        }
      />
      <DialogContent className="sm:max-w-lg rounded-3xl p-5 sm:p-6 overflow-visible">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
              Create new task<span className="text-joy-coral">.</span>
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Add a card to your board with a clear owner and due date.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 sm:space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="task-title" className="text-sm font-semibold">
                Task title
              </Label>
              <Input
                id="task-title"
                placeholder="e.g. Refresh homepage hero cards"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="h-10 sm:h-11 rounded-xl text-sm"
                maxLength={200}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="task-desc" className="text-sm font-semibold">
                Description{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <textarea
                id="task-desc"
                placeholder="Add notes, links, or quick details..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="flex min-h-16 sm:min-h-20 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-joy-coral/25 focus-visible:border-joy-coral transition-all"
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

          <DialogFooter className="flex-row justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="rounded-full h-10 px-5 text-sm cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="rounded-full h-10 px-6 bg-joy-coral hover:bg-joy-coral-hover text-joy-white gap-2 text-sm font-semibold cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Adding...</span>
                </>
              ) : (
                <span>Add task</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
