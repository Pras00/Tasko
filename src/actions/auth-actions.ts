"use server"

import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/authz"
import { checkRateLimit } from "@/lib/rate-limit"
import { registerSchema, updateNameSchema } from "@/lib/validations/auth"
import { revalidatePath } from "next/cache"
import * as bcrypt from "bcryptjs"
import type { ActionResult } from "@/types"

const BCRYPT_ROUNDS = 12

export async function registerUser(
  formData: FormData
): Promise<ActionResult> {
  try {
    const rawData = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    }

    const validation = registerSchema.safeParse(rawData)
    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0]?.message || "Invalid input data",
      }
    }

    const { name, email, password } = validation.data
    const normalizedEmail = email.toLowerCase()

    // Rate limit registration attempts per email (5 attempts / 15 min)
    const rate = checkRateLimit(`register:${normalizedEmail}`, 5, 15 * 60 * 1000)
    if (!rate.allowed) {
      return {
        success: false,
        message: "Too many registration attempts. Please try again in a few minutes.",
      }
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
      select: { id: true },
    })

    if (existingUser) {
      return {
        success: false,
        message: "Unable to create account with this email. Please sign in or use another email.",
      }
    }

    const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS)

    await prisma.user.create({
      data: {
        name,
        email: normalizedEmail,
        password: hashedPassword,
      },
    })

    return {
      success: true,
      message: "Account created successfully! You can now log in.",
    }
  } catch (error) {
    console.error("Registration error:", error)
    return {
      success: false,
      message: "Something went wrong during registration. Please try again.",
    }
  }
}

export async function updateProfileName(
  name: string
): Promise<ActionResult<{ newName: string }>> {
  try {
    const actor = await requireUser()
    if (!actor) {
      return {
        success: false,
        message: "You must be logged in to update your profile",
      }
    }

    const validation = updateNameSchema.safeParse({ name })
    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0]?.message || "Invalid name provided",
      }
    }

    const trimmedName = validation.data.name

    const updatedUser = await prisma.user.update({
      where: { id: actor.userId },
      data: { name: trimmedName },
      select: { name: true },
    })

    revalidatePath("/settings")
    revalidatePath("/dashboard")
    revalidatePath("/projects")

    return {
      success: true,
      message: "Profile name updated successfully",
      data: { newName: updatedUser.name ?? trimmedName },
    }
  } catch (error) {
    console.error("Update profile name error:", error)
    return {
      success: false,
      message: "Failed to update profile name. Please try again.",
    }
  }
}
