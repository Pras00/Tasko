import type {
  AssignableProjectRole,
  ProjectRole,
  TaskPriority,
  TaskStatus,
} from "@/types"

export const TASK_STATUSES: ReadonlyArray<{
  id: TaskStatus
  title: string
  dotClass: string
  badgeClass: string
  bgLight: string
  borderColor: string
}> = [
  {
    id: "TODO",
    title: "To Do",
    dotClass: "bg-joy-coral",
    badgeClass:
      "bg-joy-coral/12 text-joy-coral-ink dark:text-joy-coral border-joy-coral/25",
    bgLight: "bg-joy-coral-wash/40 dark:bg-joy-coral/8",
    borderColor: "border-joy-coral/25 dark:border-joy-coral/25",
  },
  {
    id: "IN_PROGRESS",
    title: "Doing",
    dotClass: "bg-joy-cobalt",
    badgeClass:
      "bg-joy-cobalt/12 text-joy-cobalt-ink dark:text-sky-400 border-joy-cobalt/25",
    bgLight: "bg-joy-cobalt-wash/45 dark:bg-joy-cobalt/10",
    borderColor: "border-joy-cobalt/25 dark:border-joy-cobalt/25",
  },
  {
    id: "IN_REVIEW",
    title: "Reviewing",
    dotClass: "bg-joy-marigold",
    badgeClass:
      "bg-joy-marigold/18 text-joy-marigold-ink dark:text-amber-300 border-joy-marigold/35",
    bgLight: "bg-joy-marigold-wash/45 dark:bg-joy-marigold/10",
    borderColor: "border-joy-marigold/35 dark:border-joy-marigold/25",
  },
  {
    id: "DONE",
    title: "Done",
    dotClass: "bg-joy-emerald",
    badgeClass:
      "bg-joy-emerald/12 text-joy-emerald-ink dark:text-emerald-400 border-joy-emerald/25",
    bgLight: "bg-joy-emerald-wash/45 dark:bg-joy-emerald/10",
    borderColor: "border-joy-emerald/25 dark:border-joy-emerald/25",
  },
]

export const TASK_PRIORITIES: ReadonlyArray<{
  id: TaskPriority
  label: string
  badgeClass: string
  color: string
}> = [
  {
    id: "LOW",
    label: "Low",
    badgeClass:
      "bg-muted text-muted-foreground border-border",
    color: "text-muted-foreground",
  },
  {
    id: "MEDIUM",
    label: "Medium",
    badgeClass:
      "bg-joy-cobalt/12 text-joy-cobalt-ink dark:text-sky-400 border-joy-cobalt/25",
    color: "text-joy-cobalt",
  },
  {
    id: "HIGH",
    label: "High",
    badgeClass:
      "bg-joy-marigold/18 text-joy-marigold-ink dark:text-amber-300 border-joy-marigold/35",
    color: "text-amber-600 dark:text-amber-400",
  },
  {
    id: "URGENT",
    label: "Urgent",
    badgeClass:
      "bg-joy-coral/12 text-joy-coral-ink dark:text-joy-coral border-joy-coral/30",
    color: "text-joy-coral",
  },
]

export const PROJECT_ROLES: ReadonlyArray<{
  id: ProjectRole
  label: string
  description: string
  badgeClass: string
}> = [
  {
    id: "OWNER",
    label: "Owner",
    description: "Full control over project, settings, members, and all tasks",
    badgeClass:
      "bg-joy-coral/12 text-joy-coral-ink dark:text-joy-coral border-joy-coral/25",
  },
  {
    id: "ADMIN",
    label: "Admin",
    description: "Can manage tasks, assign members, and invite new members",
    badgeClass:
      "bg-joy-cobalt/12 text-joy-cobalt-ink dark:text-sky-400 border-joy-cobalt/25",
  },
  {
    id: "MEMBER",
    label: "Member",
    description: "Can view project and collaborate on assigned tasks",
    badgeClass:
      "bg-joy-emerald/12 text-joy-emerald-ink dark:text-emerald-400 border-joy-emerald/25",
  },
]

const TASK_STATUS_SET = new Set<string>(TASK_STATUSES.map((s) => s.id))
const TASK_PRIORITY_SET = new Set<string>(TASK_PRIORITIES.map((p) => p.id))

export function isTaskStatus(value: string): value is TaskStatus {
  return TASK_STATUS_SET.has(value)
}

export function isTaskPriority(value: string): value is TaskPriority {
  return TASK_PRIORITY_SET.has(value)
}

export function isAssignableProjectRole(
  value: string
): value is AssignableProjectRole {
  return value === "ADMIN" || value === "MEMBER"
}
