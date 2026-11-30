"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SelectOption<T extends string = string> {
  readonly value: T
  readonly label: string
  readonly dotClass?: string
}

interface CustomSelectProps<T extends string = string> {
  value: T
  onChange: (value: T) => void
  options: ReadonlyArray<SelectOption<T>>
  placeholder?: string
  ariaLabel?: string
  variant?: "form" | "pill"
  align?: "left" | "right"
  className?: string
  disabled?: boolean
}

export function CustomSelect<T extends string = string>({
  value,
  onChange,
  options,
  placeholder = "Select...",
  ariaLabel,
  variant = "form",
  align = "left",
  className = "",
  disabled = false,
}: CustomSelectProps<T>) {
  const [open, setOpen] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const selected = options.find((opt) => opt.value === value)

  React.useEffect(() => {
    if (!open) return

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation()
        setOpen(false)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown, true)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown, true)
    }
  }, [open])

  const triggerClasses =
    variant === "pill"
      ? "h-9 rounded-full px-3.5 text-xs font-semibold gap-2"
      : "h-10 w-full rounded-xl px-3.5 text-sm font-medium gap-2"

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "inline-flex items-center justify-between border bg-background text-foreground transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
          open
            ? "border-joy-coral ring-2 ring-joy-coral/20"
            : "border-input hover:border-foreground/30",
          triggerClasses
        )}
      >
        <span className="inline-flex items-center gap-2 min-w-0 truncate">
          {selected?.dotClass && (
            <span
              className={cn(
                "h-2 w-2 rounded-full shrink-0",
                selected.dotClass
              )}
            />
          )}
          <span
            className={cn(
              "truncate",
              !selected && "text-muted-foreground font-normal"
            )}
          >
            {selected?.label ?? placeholder}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200",
            open && "rotate-180 text-joy-coral"
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className={cn(
            "absolute top-full mt-1.5 z-50 min-w-full w-max max-w-64 rounded-2xl border border-border bg-popover p-1.5 shadow-xl animate-in fade-in-0 zoom-in-95 duration-150",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          <div className="max-h-60 overflow-y-auto space-y-0.5 no-scrollbar">
            {options.map((opt) => {
              const isSelected = opt.value === value
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value)
                    setOpen(false)
                  }}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors cursor-pointer",
                    isSelected
                      ? "bg-joy-coral/12 text-joy-coral font-semibold"
                      : "text-foreground hover:bg-accent"
                  )}
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0 truncate">
                    {opt.dotClass && (
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full shrink-0",
                          opt.dotClass
                        )}
                      />
                    )}
                    <span className="truncate">{opt.label}</span>
                  </span>
                  {isSelected && (
                    <Check
                      className="w-3.5 h-3.5 text-joy-coral shrink-0"
                      strokeWidth={3}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
