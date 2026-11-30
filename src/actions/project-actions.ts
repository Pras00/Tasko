"use server"

import { prisma } from "@/lib/prisma"
import { requireProjectAccess, requireUser } from "@/lib/authz"
import {
  createProjectSchema,
  type CreateProjectInput,
} from "@/lib/validations/project"
import { revalidatePath } from "next/cache"
import type { ActionResult, ProjectDetail, ProjectRole } from "@/types"

export async function getProjects() {
  const actor = await requireUser()
  if (!actor) {
    return []
  }

  const userId = actor.userId

  try {
    const projects = await prisma.project.findMany({
      where: {
        OR: [{ ownerId: userId }, { members: { some: { userId } } }],
      },
      include: {
        owner: {
          select: { id: true, name: true, email: true, image: true },
        },
        members: {
          include: {
            user: {
              select: { id: true, name: true, email: true, image: true },
            },
          },
        },
        tasks: {
          select: { id: true, status: true },
        },
      },
      orderBy: { updatedAt: "desc" },
    })

    return projects.map((project) => {
      const completedTasks = project.tasks.filter(
        (t) => t.status === "DONE"
      ).length
      const totalTasks = project.tasks.length

      return {
        id: project.id,
        name: project.name,
        description: project.description,
        ownerId: project.ownerId,
        owner: project.owner,
        members: project.members,
        membersCount: project.members.length,
        tasksCount: totalTasks,
        completedTasksCount: completedTasks,
        progressPercent:
          totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt,
      }
    })
  } catch (error) {
    console.error("Get projects error:", error)
    return []
  }
}

export async function getProjectById(
  projectId: string
): Promise<ProjectDetail | null> {
  const actor = await requireUser()
  if (!actor || !projectId.trim()) {
    return null
  }

  const userId = actor.userId

  try {
    const project = await prisma.project.findFirst({
      where: {
        id: projectId,
        OR: [{ ownerId: userId }, { members: { some: { userId } } }],
      },
      include: {
        members: {
          include: {
            user: {
              select: { id: true, name: true, email: true, image: true },
            },
          },
          orderBy: { joinedAt: "asc" },
        },
        tasks: {
          include: {
            assignee: {
              select: { id: true, name: true, email: true, image: true },
            },
          },
          orderBy: { order: "asc" },
        },
      },
    })

    if (!project) {
      return null
    }

    const currentMembership = project.members.find((m) => m.userId === userId)
    const currentUserRole: ProjectRole =
      project.ownerId === userId
        ? "OWNER"
        : (currentMembership?.role ?? "MEMBER")

    return {
      id: project.id,
      name: project.name,
      description: project.description,
      ownerId: project.ownerId,
      currentUserRole,
      members: project.members.map((m) => ({
        id: m.id,
        userId: m.userId,
        role: m.role,
        joinedAt: m.joinedAt,
        user: m.user,
      })),
      tasks: project.tasks.map((t) => ({
        id: t.id,
        projectId: t.projectId,
        title: t.title,
        description: t.description,
        status: t.status,
        priority: t.priority,
        deadline: t.deadline,
        order: t.order,
        assigneeId: t.assigneeId,
        assignee: t.assignee,
      })),
    }
  } catch (error) {
    console.error("Get project by id error:", error)
    return null
  }
}

export async function createProject(
  input: CreateProjectInput
): Promise<ActionResult<{ id: string }>> {
  const actor = await requireUser()
  if (!actor) {
    return { success: false, message: "Unauthorized" }
  }

  const validation = createProjectSchema.safeParse(input)
  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message || "Invalid project data",
    }
  }

  const { name, description } = validation.data

  try {
    const project = await prisma.project.create({
      data: {
        name,
        description: description || null,
        ownerId: actor.userId,
        members: {
          create: {
            userId: actor.userId,
            role: "OWNER",
          },
        },
      },
      select: { id: true },
    })

    revalidatePath("/projects")
    revalidatePath("/dashboard")

    return {
      success: true,
      message: "Project created successfully",
      data: { id: project.id },
    }
  } catch (error) {
    console.error("Create project error:", error)
    return { success: false, message: "Failed to create project" }
  }
}

export async function updateProject(
  projectId: string,
  input: CreateProjectInput
): Promise<ActionResult<{ id: string }>> {
  const access = await requireProjectAccess(projectId, ["OWNER", "ADMIN"])
  if (!access) {
    return { success: false, message: "Not found or unauthorized" }
  }

  const validation = createProjectSchema.safeParse(input)
  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message || "Invalid input data",
    }
  }

  try {
    const updated = await prisma.project.update({
      where: { id: projectId },
      data: {
        name: validation.data.name,
        description: validation.data.description || null,
      },
      select: { id: true },
    })

    revalidatePath(`/projects/${projectId}`)
    revalidatePath("/projects")

    return {
      success: true,
      message: "Project updated successfully",
      data: { id: updated.id },
    }
  } catch (error) {
    console.error("Update project error:", error)
    return { success: false, message: "Failed to update project" }
  }
}

export async function deleteProject(projectId: string): Promise<ActionResult> {
  const access = await requireProjectAccess(projectId, ["OWNER"])
  if (!access) {
    return { success: false, message: "Not found or unauthorized" }
  }

  try {
    await prisma.project.delete({
      where: { id: projectId },
    })

    revalidatePath("/projects")
    revalidatePath("/dashboard")

    return { success: true, message: "Project deleted successfully" }
  } catch (error) {
    console.error("Delete project error:", error)
    return { success: false, message: "Failed to delete project" }
  }
}

export type StarterTemplateId = "personal" | "team-launch" | "client-work"

const STARTER_TEMPLATES: Record<
  StarterTemplateId,
  {
    name: string
    description: string
    tasks: ReadonlyArray<{
      title: string
      status: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE"
      priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT"
      daysFromNow?: number
    }>
  }
> = {
  personal: {
    name: "Weekly Personal Board",
    description: "A calm place to plan your week and check off what matters most.",
    tasks: [
      { title: "Pick top 3 priorities for this week", status: "TODO", priority: "HIGH", daysFromNow: 1 },
      { title: "Clear inbox & reply to pending messages", status: "IN_PROGRESS", priority: "MEDIUM", daysFromNow: 1 },
      { title: "Book dentist & weekend errands", status: "TODO", priority: "LOW", daysFromNow: 4 },
      { title: "Set up my first Tasko board", status: "DONE", priority: "LOW" },
    ],
  },
  "team-launch": {
    name: "Product Launch Plan",
    description: "Track milestones, reviews, and launch-day tasks with your team.",
    tasks: [
      { title: "Finalize launch announcement post", status: "TODO", priority: "HIGH", daysFromNow: 2 },
      { title: "Polish onboarding checklist & screenshots", status: "IN_PROGRESS", priority: "URGENT", daysFromNow: 1 },
      { title: "Review pricing & FAQ copy with team", status: "IN_REVIEW", priority: "MEDIUM", daysFromNow: 2 },
      { title: "Invite teammates to this project", status: "DONE", priority: "LOW" },
    ],
  },
  "client-work": {
    name: "Client Delivery Hub",
    description: "Keep deliverables, feedback rounds, and deadlines transparent.",
    tasks: [
      { title: "Prepare Friday presentation deck", status: "TODO", priority: "HIGH", daysFromNow: 2 },
      { title: "Build interactive homepage prototype", status: "IN_PROGRESS", priority: "URGENT", daysFromNow: 1 },
      { title: "Collect client sign-off on brand colors", status: "IN_REVIEW", priority: "MEDIUM", daysFromNow: 3 },
      { title: "Send project kickoff notes", status: "DONE", priority: "LOW" },
    ],
  },
}

export async function createStarterProject(
  templateId: StarterTemplateId
): Promise<ActionResult<{ id: string }>> {
  const actor = await requireUser()
  if (!actor) {
    return { success: false, message: "Unauthorized" }
  }

  const template = STARTER_TEMPLATES[templateId]
  if (!template) {
    return { success: false, message: "Unknown starter template" }
  }

  const now = Date.now()

  try {
    const project = await prisma.project.create({
      data: {
        name: template.name,
        description: template.description,
        ownerId: actor.userId,
        members: {
          create: {
            userId: actor.userId,
            role: "OWNER",
          },
        },
        tasks: {
          create: template.tasks.map((t, index) => ({
            title: t.title,
            status: t.status,
            priority: t.priority,
            assigneeId: actor.userId,
            createdById: actor.userId,
            order: (index + 1) * 1000,
            deadline:
              t.daysFromNow !== undefined
                ? new Date(now + t.daysFromNow * 24 * 60 * 60 * 1000)
                : null,
          })),
        },
      },
      select: { id: true },
    })

    revalidatePath("/projects")
    revalidatePath("/dashboard")

    return {
      success: true,
      message: `${template.name} is ready!`,
      data: { id: project.id },
    }
  } catch (error) {
    console.error("Create starter project error:", error)
    return { success: false, message: "Failed to create starter project" }
  }
}
