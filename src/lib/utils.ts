import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(
  name: string | null | undefined,
  fallback = "TK"
): string {
  if (!name?.trim()) return fallback
  const initials = name
    .trim()
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase()
    .slice(0, 2)
  return initials || fallback
}

/**
 * Validates that a redirect target is a strictly relative same-origin path.
 * Blocks protocol-relative URLs (//evil.com), backslashes, and external origins.
 */
export function sanitizeCallbackUrl(
  raw: string | null | undefined,
  fallback = "/dashboard"
): string {
  if (!raw) return fallback
  const trimmed = raw.trim()
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\") ||
    trimmed.includes("://")
  ) {
    return fallback
  }
  return trimmed
}
