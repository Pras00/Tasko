"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { toast } from "sonner"
import {
  Clock,
  CheckCircle2,
  Calendar,
  ArrowRight,
  Check,
  Loader2,
} from "lucide-react"
import { updateTask } from "@/actions/task-actions"
import { TASK_PRIORITIES } from "@/lib/constants"

export interface FocusTaskItem {
  id: string
  projectId: string
  title: string
  status: string
  priority: string
  deadline: Date | null
  projectName: string
}

interface FocusTaskQueueProps {
  initialTasks: FocusTaskItem[]
}

export function FocusTaskQueue({ initialTasks }: FocusTaskQueueProps) {
  const router = useRouter()
  const [completedIds, setCompletedIds] = React.useState<string[]>([])
  const [completingId, setCompletingId] = React.useState<string | null>(null)

  // Derived state: remove completed tasks optimistically without cascading renders
  const tasks = initialTasks.filter((t) => !completedIds.includes(t.id))

  const handleQuickComplete = async (taskId: string, taskTitle: string) => {
    try {
      setCompletingId(taskId)
      setCompletedIds((prev) => [...prev, taskId])

      const res = await updateTask(taskId, { status: "DONE" })
      if (res.success) {
        toast.success(`Completed: "${taskTitle}"`, {
          description: "Task status moved to Done.",
        })
        router.refresh()
      } else {
        // Rollback
        setCompletedIds((prev) => prev.filter((id) => id !== taskId))
        toast.error("Failed to complete task. Please try again.")
      }
    } catch {
      setCompletedIds((prev) => prev.filter((id) => id !== taskId))
      toast.error("An error occurred while updating task.")
    } finally {
      setCompletingId(null)
    }
  }

  return (
    <Card className="rounded-2xl border-border/70 bg-card/80 shadow-xs">
      <CardHeader className="pb-3 pt-5 px-5 flex flex-row items-center justify-between">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-500" />
            <CardTitle className="text-sm sm:text-base font-bold">Needs Action</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Direct 1-click triage for urgent deadlines
          </CardDescription>
        </div>
        {tasks.length > 0 && (
          <Badge
            variant="outline"
            className="text-[10px] font-mono px-2 py-0.5 rounded-full border-amber-500/30 text-amber-600 dark:text-amber-400 bg-amber-500/10 font-semibold"
          >
            {tasks.length} pending
          </Badge>
        )}
      </CardHeader>

      <CardContent className="px-5 pb-5 space-y-2">
        {tasks.length > 0 ? (
          tasks.map((task) => {
            const priorityMeta = TASK_PRIORITIES.find((p) => p.id === task.priority)
            const isOverdue =
              task.deadline && new Date(task.deadline).getTime() < new Date().getTime()
            const isCompleting = completingId === task.id

            return (
              <div
                key={task.id}
                className="flex items-start gap-2.5 p-3 rounded-xl border border-border/60 bg-background/50 hover:bg-accent/40 hover:border-border transition-all group"
              >
                {/* 1-Click Interactive Complete Checkbox */}
                <button
                  type="button"
                  onClick={() => handleQuickComplete(task.id, task.title)}
                  disabled={isCompleting}
                  className="mt-0.5 h-4.5 w-4.5 rounded-lg border border-border/80 bg-background hover:bg-emerald-500/10 hover:border-emerald-500 flex items-center justify-center transition-all cursor-pointer shrink-0 text-transparent hover:text-emerald-600 dark:hover:text-emerald-400"
                  title="Mark as Done"
                >
                  {isCompleting ? (
                    <Loader2 className="w-3 h-3 text-primary animate-spin" />
                  ) : (
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  )}
                </button>

                {/* Task Details */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/projects/${task.projectId}`}
                      className="text-[10px] font-mono text-muted-foreground hover:text-foreground transition-colors truncate"
                    >
                      {task.projectName}
                    </Link>
                    <Badge
                      variant="outline"
                      className={`text-[9px] font-mono px-1.5 py-0 rounded font-semibold ${priorityMeta?.badgeClass}`}
                    >
                      {task.priority}
                    </Badge>
                  </div>

                  <Link
                    href={`/projects/${task.projectId}`}
                    className="block text-xs font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1"
                  >
                    {task.title}
                  </Link>

                  {task.deadline && (
                    <div className="flex items-center gap-1.5 text-[10px] font-mono tabular-nums pt-0.5">
                      <Calendar className="w-3 h-3 text-muted-foreground" />
                      <span
                        className={
                          isOverdue
                            ? "text-rose-600 dark:text-rose-400 font-semibold"
                            : "text-muted-foreground"
                        }
                      >
                        {isOverdue ? "Overdue: " : "Due: "}
                        {new Date(task.deadline).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  )}
                </div>

                {/* Jump to Project Board */}
                <Link
                  href={`/projects/${task.projectId}`}
                  className="mt-0.5 p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  title="Open Board"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )
          })
        ) : (
          <div className="p-8 text-center rounded-xl border border-dashed border-border/70 bg-muted/10 space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h5 className="text-xs font-bold text-foreground">All caught up!</h5>
              <p className="text-[11px] text-muted-foreground">
                No urgent or overdue tasks in your active projects.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
