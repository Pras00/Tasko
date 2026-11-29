"use server"

import { prisma } from "@/lib/prisma"
import { requireProjectAccess, requireTaskAccess } from "@/lib/authz"
import {
  createTaskSchema,
  updateTaskOrderSchema,
  updateTaskSchema,
  type CreateTaskInput,
  type UpdateTaskInput,
} from "@/lib/validations/task"
import { revalidatePath } from "next/cache"
import type { ActionResult, TaskStatus } from "@/types"

export async function createTask(
  projectId: string,
  input: CreateTaskInput
): Promise<ActionResult<{ id: string }>> {
  const access = await requireProjectAccess(projectId)
  if (!access) {
    return { success: false, message: "Not found or unauthorized" }
  }

  const validation = createTaskSchema.safeParse(input)
  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message || "Invalid task data",
    }
  }

  const { title, description, status, priority, assigneeId, deadline } =
    validation.data

  if (assigneeId) {
    const assigneeMember = await prisma.projectMember.findUnique({
      where: {
        projectId_userId: { projectId, userId: assigneeId },
      },
      select: { id: true },
    })
    if (!assigneeMember) {
      return {
        success: false,
        message: "Selected assignee is not a member of this project",
      }
    }
  }

  try {
    const highestOrderTask = await prisma.task.findFirst({
      where: { projectId, status },
      orderBy: { order: "desc" },
      select: { order: true },
    })

    const baseOrder =
      highestOrderTask && Number.isFinite(highestOrderTask.order)
        ? highestOrderTask.order
        : 0
    const newOrder = baseOrder + 1000

    const task = await prisma.task.create({
      data: {
        projectId,
        title,
        description: description || null,
        status,
        priority,
        assigneeId: assigneeId || null,
        createdById: access.userId,
        deadline: deadline ? new Date(deadline) : null,
        order: newOrder,
      },
      select: { id: true },
    })

    revalidatePath(`/projects/${projectId}`)
    revalidatePath("/dashboard")

    return {
      success: true,
      message: "Task created successfully",
      data: { id: task.id },
    }
  } catch (error) {
    console.error("Create task error:", error)
    return { success: false, message: "Failed to create task" }
  }
}

export async function updateTask(
  taskId: string,
  input: UpdateTaskInput
): Promise<ActionResult<{ id: string }>> {
  const access = await requireTaskAccess(taskId)
  if (!access) {
    return { success: false, message: "Not found or unauthorized" }
  }

  const validation = updateTaskSchema.safeParse(input)
  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message || "Invalid task data",
    }
  }

  const data = validation.data

  if (data.assigneeId) {
    const validAssignee = await prisma.projectMember.findUnique({
      where: {
        projectId_userId: {
          projectId: access.projectId,
          userId: data.assigneeId,
        },
      },
      select: { id: true },
    })
    if (!validAssignee) {
      return {
        success: false,
        message: "Selected assignee is not a member of this project",
      }
    }
  }

  try {
    const updated = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(data.title !== undefined && { title: data.title }),
        ...(data.description !== undefined && {
          description: data.description || null,
        }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.priority !== undefined && { priority: data.priority }),
        ...(data.assigneeId !== undefined && {
          assigneeId: data.assigneeId || null,
        }),
        ...(data.deadline !== undefined && {
          deadline: data.deadline ? new Date(data.deadline) : null,
        }),
      },
      select: { id: true },
    })

    revalidatePath(`/projects/${access.projectId}`)
    revalidatePath("/dashboard")

    return {
      success: true,
      message: "Task updated successfully",
      data: { id: updated.id },
    }
  } catch (error) {
    console.error("Update task error:", error)
    return { success: false, message: "Failed to update task" }
  }
}

export async function updateTaskStatusAndOrder(
  taskId: string,
  newStatus: TaskStatus,
  newOrder: number
): Promise<ActionResult<{ id: string }>> {
  const validation = updateTaskOrderSchema.safeParse({
    taskId,
    newStatus,
    newOrder,
  })
  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message || "Invalid task ordering",
    }
  }

  const access = await requireTaskAccess(validation.data.taskId)
  if (!access) {
    return { success: false, message: "Not found or unauthorized" }
  }

  try {
    const updated = await prisma.task.update({
      where: { id: access.taskId },
      data: {
        status: validation.data.newStatus,
        order: validation.data.newOrder,
      },
      select: { id: true },
    })

    revalidatePath(`/projects/${access.projectId}`)
    return {
      success: true,
      message: "Task position updated",
      data: { id: updated.id },
    }
  } catch (error) {
    console.error("Update task status error:", error)
    return { success: false, message: "Failed to update task status" }
  }
}

export async function deleteTask(taskId: string): Promise<ActionResult> {
  const access = await requireTaskAccess(taskId)
  if (!access) {
    return { success: false, message: "Not found or unauthorized" }
  }

  const canDelete =
    access.role === "OWNER" ||
    access.role === "ADMIN" ||
    access.createdById === access.userId

  if (!canDelete) {
    return {
      success: false,
      message: "You don't have permission to delete this task",
    }
  }

  try {
    await prisma.task.delete({
      where: { id: access.taskId },
    })

    revalidatePath(`/projects/${access.projectId}`)
    revalidatePath("/dashboard")

    return { success: true, message: "Task deleted successfully" }
  } catch (error) {
    console.error("Delete task error:", error)
    return { success: false, message: "Failed to delete task" }
  }
}
