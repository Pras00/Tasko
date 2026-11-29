"use server"

import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/authz"
import type { FocusTaskItem } from "@/types"

export async function getDashboardMetrics() {
  const actor = await requireUser()
  if (!actor) {
    return null
  }

  const userId = actor.userId

  try {
    const projects = await prisma.project.findMany({
      where: {
        OR: [{ ownerId: userId }, { members: { some: { userId } } }],
      },
      include: {
        members: {
          select: { id: true },
        },
        tasks: {
          select: {
            id: true,
            title: true,
            status: true,
            priority: true,
            deadline: true,
            updatedAt: true,
          },
          orderBy: { updatedAt: "desc" },
        },
      },
      orderBy: { updatedAt: "desc" },
    })

    let totalTasks = 0
    let completedTasks = 0
    let inProgressTasks = 0
    let todoTasks = 0
    let inReviewTasks = 0
    let overdueTasksCount = 0
    let dueSoonTasksCount = 0

    const allTasks: FocusTaskItem[] = []
    const now = new Date()
    const in48Hours = new Date(now.getTime() + 48 * 60 * 60 * 1000)

    for (const project of projects) {
      for (const task of project.tasks) {
        allTasks.push({
          id: task.id,
          projectId: project.id,
          title: task.title,
          status: task.status,
          priority: task.priority,
          deadline: task.deadline,
          projectName: project.name,
        })

        totalTasks++
        if (task.status === "DONE") completedTasks++
        if (task.status === "IN_PROGRESS") inProgressTasks++
        if (task.status === "TODO") todoTasks++
        if (task.status === "IN_REVIEW") inReviewTasks++

        if (task.deadline && task.status !== "DONE") {
          const d = new Date(task.deadline)
          if (d < now) {
            overdueTasksCount++
          } else if (d <= in48Hours) {
            dueSoonTasksCount++
          }
        }
      }
    }

    const completionRate =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

    const urgentTasks = allTasks
      .filter((t) => t.status !== "DONE")
      .sort((a, b) => {
        if (a.deadline && b.deadline) {
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
        }
        if (a.deadline) return -1
        if (b.deadline) return 1
        return 0
      })
      .slice(0, 5)

    return {
      totalProjects: projects.length,
      totalTasks,
      completedTasks,
      inProgressTasks,
      todoTasks,
      inReviewTasks,
      overdueTasksCount,
      dueSoonTasksCount,
      completionRate,
      recentProjects: projects.slice(0, 4).map((p) => {
        const doneCount = p.tasks.filter((t) => t.status === "DONE").length
        return {
          id: p.id,
          name: p.name,
          description: p.description,
          ownerId: p.ownerId,
          membersCount: p.members.length,
          tasksCount: p.tasks.length,
          completedCount: doneCount,
          progressPercent:
            p.tasks.length > 0 ? Math.round((doneCount / p.tasks.length) * 100) : 0,
          updatedAt: p.updatedAt,
        }
      }),
      urgentTasks,
    }
  } catch (error) {
    console.error("Get dashboard metrics error:", error)
    return null
  }
}
