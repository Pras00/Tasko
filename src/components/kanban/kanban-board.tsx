"use client"

import * as React from "react"
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd"
import type { ProjectMemberWithUser, TaskItem, TaskPriority } from "@/types"
import { isTaskStatus, TASK_STATUSES } from "@/lib/constants"
import { TaskCard } from "@/components/kanban/task-card"
import { CreateTaskDialog } from "@/components/kanban/create-task-dialog"
import { updateTaskStatusAndOrder } from "@/actions/task-actions"
import { toast } from "sonner"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMounted } from "@/hooks/use-mounted"

interface KanbanBoardProps {
  projectId: string
  initialTasks: TaskItem[]
  members: ProjectMemberWithUser[]
  filterQuery?: string
  filterPriority?: TaskPriority | "ALL"
  filterAssignee?: string
}

export function KanbanBoard({
  projectId,
  initialTasks,
  members,
  filterQuery = "",
  filterPriority = "ALL",
  filterAssignee = "ALL",
}: KanbanBoardProps) {
  const [tasks, setTasks] = React.useState<TaskItem[]>(initialTasks)
  const [prevInitialTasks, setPrevInitialTasks] = React.useState<TaskItem[]>(initialTasks)
  const isMounted = useMounted()

  // Sync state when initialTasks prop changes from server
  if (initialTasks !== prevInitialTasks) {
    setPrevInitialTasks(initialTasks)
    setTasks(initialTasks)
  }

  // Filter tasks based on search & filters (ready for Phase 4)
  const filteredTasks = React.useMemo(() => {
    return tasks.filter((task) => {
      // Query filter (title & description)
      if (filterQuery.trim()) {
        const q = filterQuery.toLowerCase()
        const titleMatch = task.title.toLowerCase().includes(q)
        const descMatch = task.description?.toLowerCase().includes(q) || false
        if (!titleMatch && !descMatch) return false
      }

      // Priority filter
      if (filterPriority !== "ALL" && task.priority !== filterPriority) {
        return false
      }

      // Assignee filter
      if (filterAssignee !== "ALL") {
        if (filterAssignee === "UNASSIGNED" && task.assigneeId) return false
        if (filterAssignee !== "UNASSIGNED" && task.assigneeId !== filterAssignee) return false
      }

      return true
    })
  }, [tasks, filterQuery, filterPriority, filterAssignee])

  const onDragStart = () => {
    // Subtle haptic feedback on mobile touch devices when card lifts
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(30)
      } catch {}
    }
  }

  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result

    // Dropped outside a valid droppable
    if (!destination) return

    // Dropped in the same position
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return
    }

    if (!isTaskStatus(destination.droppableId)) return
    const destStatus = destination.droppableId

    // Clone tasks for optimistic update
    const previousTasks = [...tasks]

    // Separate tasks in destination column
    const destTasks = tasks
      .filter((t) => t.status === destStatus && t.id !== draggableId)
      .sort((a, b) => a.order - b.order)

    // Calculate new order
    let newOrder = 1000
    if (destTasks.length === 0) {
      newOrder = 1000
    } else if (destination.index === 0) {
      newOrder = destTasks[0].order / 2
    } else if (destination.index >= destTasks.length) {
      newOrder = destTasks[destTasks.length - 1].order + 1000
    } else {
      const prevOrder = destTasks[destination.index - 1].order
      const nextOrder = destTasks[destination.index].order
      newOrder = (prevOrder + nextOrder) / 2
    }

    // Apply optimistic update locally
    const updatedTasks = tasks.map((t) => {
      if (t.id === draggableId) {
        return {
          ...t,
          status: destStatus,
          order: newOrder,
        }
      }
      return t
    })

    setTasks(updatedTasks)

    // Send update to server action
    try {
      const res = await updateTaskStatusAndOrder(draggableId, destStatus, newOrder)
      if (!res.success) {
        // Rollback on server rejection
        setTasks(previousTasks)
        toast.error(res.message || "Failed to update task position")
      }
    } catch {
      setTasks(previousTasks)
      toast.error("Failed to move task")
    }
  }

  if (!isMounted) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start pb-8">
        {TASK_STATUSES.map((status) => (
          <div
            key={status.id}
            className="rounded-2xl border border-border/60 bg-accent/20 p-4 min-h-112"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-sm">{status.title}</span>
            </div>
            <div className="space-y-3">
              <div className="h-28 rounded-xl bg-card/60 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <DragDropContext onDragStart={onDragStart} onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start pb-8">
        {TASK_STATUSES.map((statusColumn) => {
          const columnTasks = filteredTasks
            .filter((t) => t.status === statusColumn.id)
            .sort((a, b) => a.order - b.order)

          return (
            <div
              key={statusColumn.id}
              className="flex flex-col rounded-3xl border border-border bg-card shadow-xs overflow-hidden transition-colors"
            >
              {/* Crisp Top Stage Color Bar */}
              <div className={`h-1.5 w-full ${statusColumn.dotClass}`} />

              {/* Column Header with Soft Tinted Wash */}
              <div
                className={`flex items-center justify-between px-4 py-3 border-b border-border/70 ${statusColumn.bgLight}`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${statusColumn.dotClass}`}
                  />
                  <h3 className="font-heading font-bold text-sm text-foreground">
                    {statusColumn.title}
                  </h3>
                  <span
                    className={`inline-flex h-5 min-w-5 px-2 items-center justify-center rounded-full border text-xs tabular font-bold ${statusColumn.badgeClass}`}
                  >
                    {columnTasks.length}
                  </span>
                </div>

                <CreateTaskDialog
                  projectId={projectId}
                  defaultStatus={statusColumn.id}
                  members={members}
                  trigger={
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-full text-muted-foreground hover:text-foreground hover:bg-card cursor-pointer"
                      title={`Add task to ${statusColumn.title}`}
                      aria-label={`Add task to ${statusColumn.title}`}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  }
                />
              </div>

              {/* Droppable Column Area */}
              <div className="p-3">
                <Droppable droppableId={statusColumn.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`flex flex-col gap-3 min-h-88 rounded-2xl p-1.5 transition-all ${
                        snapshot.isDraggingOver
                          ? `${statusColumn.bgLight} ring-2 ring-joy-coral/40`
                          : "bg-muted/45"
                      }`}
                    >
                      {columnTasks.map((task, index) => (
                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >
                          {(dragProvided, dragSnapshot) => (
                            <div
                              ref={dragProvided.innerRef}
                              {...dragProvided.draggableProps}
                              {...dragProvided.dragHandleProps}
                              style={{
                                ...dragProvided.draggableProps.style,
                                ...(dragSnapshot.isDragging
                                  ? { zIndex: 99999 }
                                  : {}),
                              }}
                            >
                              <TaskCard
                                task={task}
                                members={members}
                                isDragging={dragSnapshot.isDragging}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}

                      {columnTasks.length === 0 && !snapshot.isDraggingOver && (
                        <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/60 p-6 text-center gap-2">
                          <p className="text-sm font-medium text-muted-foreground">
                            No tasks here yet
                          </p>
                          <CreateTaskDialog
                            projectId={projectId}
                            defaultStatus={statusColumn.id}
                            members={members}
                            trigger={
                              <Button
                                variant="outline"
                                size="sm"
                                className="rounded-full h-8 px-3.5 text-xs font-semibold border-border hover:border-joy-coral/50 hover:text-joy-coral gap-1 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>Add task</span>
                              </Button>
                            }
                          />
                        </div>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            </div>
          )
        })}
      </div>
    </DragDropContext>
  )
}

