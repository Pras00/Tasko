"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Monitor, Moon, Sun } from "lucide-react"
import { useMounted } from "@/hooks/use-mounted"

const THEME_OPTIONS = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
] as const

export function ThemeSelector() {
  const { theme, setTheme } = useTheme()
  const mounted = useMounted()

  const current = mounted ? (theme ?? "system") : "system"

  return (
    <div
      role="radiogroup"
      aria-label="Theme mode"
      className="grid grid-cols-3 gap-2 sm:w-72"
    >
      {THEME_OPTIONS.map((opt) => {
        const Icon = opt.icon
        const active = current === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setTheme(opt.id)}
            className={`inline-flex items-center justify-center gap-1.5 h-10 rounded-full border text-sm font-semibold transition-all cursor-pointer ${
              active
                ? "border-joy-coral bg-joy-coral/12 text-joy-coral"
                : "border-border bg-background text-muted-foreground hover:text-foreground hover:border-foreground/25"
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}
