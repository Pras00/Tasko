import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import type { ProjectRole } from "@/types"

export interface AuthenticatedActor {
  readonly userId: string
}

export interface ProjectAccessContext extends AuthenticatedActor {
  readonly projectId: string
  readonly ownerId: string
  readonly role: ProjectRole
}

export interface TaskAccessContext extends ProjectAccessContext {
  readonly taskId: string
  readonly createdById: string
}

/**
 * Returns the authenticated user's ID, or null when unauthenticated.
 */
export async function requireUser(): Promise<AuthenticatedActor | null> {
  const session = await auth()
  if (!session?.user?.id) {
    return null
  }
  return { userId: session.user.id }
}

/**
 * Verifies project existence, caller membership, and optional role constraints in one targeted query.
 * Returns null uniformly for both non-existent and unauthorized projects to prevent IDOR enumeration.
 */
export async function requireProjectAccess(
  projectId: string,
  allowedRoles?: ReadonlyArray<ProjectRole>
): Promise<ProjectAccessContext | null> {
  const actor = await requireUser()
  if (!actor || !projectId.trim()) return null

  const membership = await prisma.projectMember.findUnique({
    where: {
      projectId_userId: { projectId, userId: actor.userId },
    },
    select: {
      role: true,
      project: {
        select: { ownerId: true },
      },
    },
  })

  if (!membership) return null

  const effectiveRole: ProjectRole =
    membership.project.ownerId === actor.userId ? "OWNER" : membership.role

  if (allowedRoles && !allowedRoles.includes(effectiveRole)) {
    return null
  }

  return {
    userId: actor.userId,
    projectId,
    ownerId: membership.project.ownerId,
    role: effectiveRole,
  }
}

/**
 * Verifies task existence and caller membership in the task's project without fetching all project members.
 */
export async function requireTaskAccess(
  taskId: string
): Promise<TaskAccessContext | null> {
  const actor = await requireUser()
  if (!actor || !taskId.trim()) return null

  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: {
      id: true,
      projectId: true,
      createdById: true,
      project: {
        select: {
          ownerId: true,
          members: {
            where: { userId: actor.userId },
            select: { role: true },
            take: 1,
          },
        },
      },
    },
  })

  if (!task) return null

  const callerMembership = task.project.members[0]
  if (!callerMembership) return null

  const effectiveRole: ProjectRole =
    task.project.ownerId === actor.userId ? "OWNER" : callerMembership.role

  return {
    userId: actor.userId,
    projectId: task.projectId,
    ownerId: task.project.ownerId,
    role: effectiveRole,
    taskId: task.id,
    createdById: task.createdById,
  }
}
