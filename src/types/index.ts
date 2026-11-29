export type SystemRole = "USER" | "ADMIN"

export type ProjectRole = "OWNER" | "ADMIN" | "MEMBER"

export type AssignableProjectRole = "ADMIN" | "MEMBER"

export type TaskStatus = "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE"

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT"

export type ActionResult<T = undefined> = T extends undefined
  ? { success: true; message: string } | { success: false; message: string }
  :
      | { success: true; message: string; data: T }
      | { success: false; message: string }

export interface UserSummary {
  id: string
  name: string | null
  email: string
  image?: string | null
}

export interface ProjectMemberWithUser {
  id: string
  userId: string
  role: ProjectRole
  joinedAt?: string | Date
  user: UserSummary
}

export interface TaskItem {
  id: string
  projectId: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  deadline: string | Date | null
  order: number
  assigneeId: string | null
  assignee: UserSummary | null
}

export interface FocusTaskItem {
  id: string
  projectId: string
  title: string
  status: TaskStatus
  priority: TaskPriority
  deadline: Date | null
  projectName: string
}

export interface NavProject {
  id: string
  name: string
  progressPercent?: number
  tasksCount?: number
}

export interface ProjectDetail {
  id: string
  name: string
  description: string | null
  ownerId: string
  currentUserRole: ProjectRole
  members: ProjectMemberWithUser[]
  tasks: TaskItem[]
}
