import { z } from "zod"

const deadlineField = z
  .string()
  .trim()
  .refine((val) => !Number.isNaN(Date.parse(val)), {
    message: "Invalid deadline date format",
  })
  .optional()
  .nullable()

export const taskStatusEnum = z.enum(["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"])
export const taskPriorityEnum = z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"])

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Task title must be at least 2 characters")
    .max(200, "Task title must be under 200 characters"),
  description: z
    .string()
    .trim()
    .max(2000, "Description must be under 2000 characters")
    .optional()
    .nullable(),
  status: taskStatusEnum.default("TODO"),
  priority: taskPriorityEnum.default("MEDIUM"),
  assigneeId: z.string().trim().min(1).optional().nullable(),
  deadline: deadlineField,
})

export const updateTaskSchema = createTaskSchema.partial()

export const updateTaskOrderSchema = z.object({
  taskId: z.string().trim().min(1, "Invalid task ID"),
  newStatus: taskStatusEnum,
  newOrder: z
    .number()
    .finite("Order must be a finite number")
    .min(-1_000_000_000)
    .max(1_000_000_000),
})

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
export type UpdateTaskOrderInput = z.infer<typeof updateTaskOrderSchema>
