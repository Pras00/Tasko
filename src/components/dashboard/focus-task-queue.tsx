"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  Calendar,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
} from "lucide-react"
import { updateTask } from "@/actions/task-actions"
import { TASK_PRIORITIES } from "@/lib/constants"
import type { FocusTaskItem } from "@/types"

interface FocusTaskQueueProps {
  initialTasks: FocusTaskItem[]
}

export function FocusTaskQueue({ initialTasks }: FocusTaskQueueProps) {
  const router = useRouter()
  const [completedIds, setCompletedIds] = React.useState<string[]>([])
  const [completingId, setCompletingId] = React.useState<string | null>(null)

  const tasks = initialTasks.filter((t) => !completedIds.includes(t.id))

  const handleQuickComplete = async (taskId: string, taskTitle: string) => {
    try {
      setCompletingId(taskId)
      setCompletedIds((prev) => [...prev, taskId])

      const res = await updateTask(taskId, { status: "DONE" })
      if (res.success) {
        toast.success(`Done: "${taskTitle}"`)
        router.refresh()
      } else {
        setCompletedIds((prev) => prev.filter((id) => id !== taskId))
        toast.error("Couldn't update that task. Please try again.")
      }
    } catch {
      setCompletedIds((prev) => prev.filter((id) => id !== taskId))
      toast.error("Something went wrong while updating the task.")
    } finally {
      setCompletingId(null)
    }
  }

  return (
    <section className="rounded-3xl border border-border bg-card p-6 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="font-heading text-lg font-bold text-foreground">
            Up Next
          </h2>
          <p className="text-sm text-muted-foreground">
            Tasks due soon or needing a quick check-off.
          </p>
        </div>
        {tasks.length > 0 && (
          <span className="rounded-full bg-joy-coral/12 text-joy-coral px-3 py-1 text-xs font-bold tabular shrink-0">
            {tasks.length} left
          </span>
        )}
      </div>

      <div className="space-y-2.5">
        {tasks.length > 0 ? (
          tasks.map((task) => {
            const priorityMeta = TASK_PRIORITIES.find(
              (p) => p.id === task.priority
            )
            const isOverdue =
              task.deadline &&
              new Date(task.deadline).getTime() < new Date().getTime()
            const isCompleting = completingId === task.id

            return (
              <div
                key={task.id}
                className="flex items-start gap-3 p-3.5 rounded-2xl border border-border bg-background/60 hover:border-joy-coral/35 transition-colors group"
              >
                <button
                  type="button"
                  onClick={() => handleQuickComplete(task.id, task.title)}
                  disabled={isCompleting}
                  className="mt-0.5 h-5 w-5 rounded-full border-2 border-border bg-card hover:border-joy-emerald hover:bg-joy-emerald/15 flex items-center justify-center transition-all cursor-pointer shrink-0 text-transparent hover:text-joy-emerald"
                  aria-label={`Mark ${task.title} as done`}
                  title="Mark as done"
                >
                  {isCompleting ? (
                    <Loader2 className="w-3 h-3 text-joy-coral animate-spin" />
                  ) : (
                    <Check className="w-3 h-3" strokeWidth={3} />
                  )}
                </button>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/projects/${task.projectId}`}
                      className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors truncate"
                    >
                      {task.projectName}
                    </Link>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-2xs font-semibold shrink-0 ${priorityMeta?.badgeClass}`}
                    >
                      {priorityMeta?.label ?? task.priority}
                    </span>
                  </div>

                  <Link
                    href={`/projects/${task.projectId}`}
                    className="block text-sm font-semibold text-foreground group-hover:text-joy-coral transition-colors line-clamp-1"
                  >
                    {task.title}
                  </Link>

                  {task.deadline && (
                    <div className="flex items-center gap-1.5 text-xs tabular pt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                      <span
                        className={
                          isOverdue
                            ? "text-joy-coral font-semibold"
                            : "text-muted-foreground"
                        }
                      >
                        {isOverdue ? "Overdue · " : "Due "}
                        {new Date(task.deadline).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  )}
                </div>

                <Link
                  href={`/projects/${task.projectId}`}
                  className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent transition-colors shrink-0 self-center"
                  aria-label={`Open ${task.projectName}`}
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )
          })
        ) : (
          <div className="py-10 px-4 text-center rounded-2xl border border-dashed border-border space-y-2">
            <div className="mx-auto w-10 h-10 rounded-full bg-joy-emerald/15 text-joy-emerald flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-base font-bold text-foreground">
              You&apos;re all caught up
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
              No overdue or urgent tasks right now. Enjoy the calm!
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
