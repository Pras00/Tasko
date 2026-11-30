"use server"

import { prisma } from "@/lib/prisma"
import { requireProjectAccess } from "@/lib/authz"
import { checkRateLimit } from "@/lib/rate-limit"
import {
  addMemberSchema,
  updateRoleSchema,
  type AddMemberInput,
} from "@/lib/validations/member"
import { revalidatePath } from "next/cache"
import type { ActionResult, AssignableProjectRole } from "@/types"

export async function addProjectMember(
  projectId: string,
  input: AddMemberInput
): Promise<ActionResult> {
  const access = await requireProjectAccess(projectId, ["OWNER", "ADMIN"])
  if (!access) {
    return {
      success: false,
      message: "Only project Owner or Admin can add members",
    }
  }

  // Prevent invite flooding / email probing (15 invites / 10 min per actor)
  const rate = checkRateLimit(`invite:${access.userId}`, 15, 10 * 60 * 1000)
  if (!rate.allowed) {
    return {
      success: false,
      message: "Too many invite requests. Please wait a moment and try again.",
    }
  }

  const validation = addMemberSchema.safeParse(input)
  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message || "Invalid input data",
    }
  }

  const { email, role } = validation.data
  const normalizedEmail = email.toLowerCase()

  const targetUser = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    select: { id: true },
  })

  // Generic error prevents user enumeration & profile scraping
  if (!targetUser) {
    return {
      success: false,
      message: "Unable to add this email. Ensure the user has an active Tasko account.",
    }
  }

  const existingMembership = await prisma.projectMember.findUnique({
    where: {
      projectId_userId: { projectId, userId: targetUser.id },
    },
    select: { id: true },
  })

  if (existingMembership) {
    return {
      success: false,
      message: "Unable to add this email. Ensure the user is not already a member.",
    }
  }

  try {
    await prisma.projectMember.create({
      data: {
        projectId,
        userId: targetUser.id,
        role,
      },
    })

    revalidatePath(`/projects/${projectId}`)
    return { success: true, message: "Member added successfully" }
  } catch (error) {
    console.error("Add member error:", error)
    return { success: false, message: "Failed to add member" }
  }
}

export async function removeProjectMember(
  projectId: string,
  targetUserId: string
): Promise<ActionResult> {
  const access = await requireProjectAccess(projectId, ["OWNER", "ADMIN"])
  if (!access) {
    return {
      success: false,
      message: "Not found or unauthorized",
    }
  }

  if (access.ownerId === targetUserId) {
    return {
      success: false,
      message: "Project owner cannot be removed from the project",
    }
  }

  const targetMember = await prisma.projectMember.findUnique({
    where: {
      projectId_userId: { projectId, userId: targetUserId },
    },
    select: { role: true },
  })

  if (!targetMember) {
    return { success: false, message: "Member not found in this project" }
  }

  // Prevent peer ADMINs from removing other ADMINs
  if (access.role === "ADMIN" && targetMember.role !== "MEMBER") {
    return {
      success: false,
      message: "Only the project Owner can remove Admin members",
    }
  }

  try {
    await prisma.$transaction([
      prisma.task.updateMany({
        where: { projectId, assigneeId: targetUserId },
        data: { assigneeId: null },
      }),
      prisma.projectMember.delete({
        where: {
          projectId_userId: { projectId, userId: targetUserId },
        },
      }),
    ])

    revalidatePath(`/projects/${projectId}`)
    return { success: true, message: "Member removed from project" }
  } catch (error) {
    console.error("Remove member error:", error)
    return { success: false, message: "Failed to remove member" }
  }
}

export async function updateProjectMemberRole(
  projectId: string,
  targetUserId: string,
  newRole: AssignableProjectRole
): Promise<ActionResult> {
  const access = await requireProjectAccess(projectId, ["OWNER"])
  if (!access) {
    return {
      success: false,
      message: "Not found or unauthorized",
    }
  }

  if (access.ownerId === targetUserId) {
    return {
      success: false,
      message: "Cannot change the project owner's role",
    }
  }

  const validation = updateRoleSchema.safeParse({ role: newRole })
  if (!validation.success) {
    return {
      success: false,
      message: "Invalid role specified",
    }
  }

  try {
    await prisma.projectMember.update({
      where: {
        projectId_userId: { projectId, userId: targetUserId },
      },
      data: { role: validation.data.role },
    })

    revalidatePath(`/projects/${projectId}`)
    return { success: true, message: "Role updated successfully" }
  } catch (error) {
    console.error("Update role error:", error)
    return { success: false, message: "Failed to update role" }
  }
}

export async function leaveProject(projectId: string): Promise<ActionResult> {
  const access = await requireProjectAccess(projectId)
  if (!access) {
    return { success: false, message: "Project not found" }
  }

  if (access.ownerId === access.userId) {
    return {
      success: false,
      message: "Project owners cannot leave. Delete the project instead.",
    }
  }

  try {
    await prisma.$transaction([
      prisma.task.updateMany({
        where: { projectId, assigneeId: access.userId },
        data: { assigneeId: null },
      }),
      prisma.projectMember.delete({
        where: {
          projectId_userId: { projectId, userId: access.userId },
        },
      }),
    ])

    revalidatePath("/projects")
    revalidatePath("/dashboard")
    return { success: true, message: "You left the project" }
  } catch (error) {
    console.error("Leave project error:", error)
    return { success: false, message: "Failed to leave project" }
  }
}
