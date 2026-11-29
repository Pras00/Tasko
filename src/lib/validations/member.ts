import { z } from "zod"

export const addMemberSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(254, "Email address is too long"),
  role: z.enum(["ADMIN", "MEMBER"]).default("MEMBER"),
})

export const updateRoleSchema = z.object({
  role: z.enum(["ADMIN", "MEMBER"]),
})

export type AddMemberInput = z.infer<typeof addMemberSchema>
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>
