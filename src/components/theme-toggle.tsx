"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useMounted } from "@/hooks/use-mounted"

export function switchThemeSmoothly(
  setTheme: (theme: string) => void,
  nextTheme: "light" | "dark"
) {
  if (typeof document !== "undefined") {
    const root = document.documentElement
    root.classList.add("theme-transition")
    window.setTimeout(() => {
      root.classList.remove("theme-transition")
    }, 320)
  }
  setTheme(nextTheme)
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()

  const isDark = mounted && resolvedTheme === "dark"

  const handleToggle = () => {
    switchThemeSmoothly(setTheme, isDark ? "light" : "dark")
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card hover:border-joy-coral/45 hover:bg-accent transition-colors cursor-pointer overflow-hidden"
    >
      <Sun
        className={`h-4 w-4 text-amber-500 transition-all duration-300 ${
          isDark
            ? "rotate-90 scale-0 opacity-0"
            : "rotate-0 scale-100 opacity-100"
        }`}
      />
      <Moon
        className={`absolute h-4 w-4 text-joy-coral transition-all duration-300 ${
          isDark
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-90 scale-0 opacity-0"
        }`}
      />
    </button>
  )
}
