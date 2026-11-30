"use client"

import * as React from "react"
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface CustomDatePickerProps {
  value: string // YYYY-MM-DD or ""
  onChange: (value: string) => void
  placeholder?: string
  ariaLabel?: string
  className?: string
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const

function toIsoDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function parseIsoDate(iso: string): Date | null {
  if (!iso) return null
  const parts = iso.split("-").map(Number)
  const y = parts[0]
  const m = parts[1]
  const d = parts[2]
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

function formatDisplayDate(iso: string): string {
  const parsed = parseIsoDate(iso)
  if (!parsed) return ""
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function addDays(base: Date, days: number): Date {
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate())
  next.setDate(next.getDate() + days)
  return next
}

export function CustomDatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  ariaLabel = "Select date",
  className = "",
}: CustomDatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const today = React.useMemo(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), now.getDate())
  }, [])

  const todayIso = toIsoDate(today)
  const selectedDate = parseIsoDate(value)

  const [viewYear, setViewYear] = React.useState(
    selectedDate?.getFullYear() ?? today.getFullYear()
  )
  const [viewMonth, setViewMonth] = React.useState(
    selectedDate?.getMonth() ?? today.getMonth()
  )

  const handleToggle = () => {
    if (!open) {
      const anchor = parseIsoDate(value) ?? today
      setViewYear(anchor.getFullYear())
      setViewMonth(anchor.getMonth())
    }
    setOpen((prev) => !prev)
  }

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

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear((y) => y - 1)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear((y) => y + 1)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  // Build 42-cell (6x7) calendar grid
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate()

  const cells: Array<{ iso: string; day: number; inMonth: boolean }> = []

  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i
    const date = new Date(viewYear, viewMonth - 1, d)
    cells.push({ iso: toIsoDate(date), day: d, inMonth: false })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(viewYear, viewMonth, d)
    cells.push({ iso: toIsoDate(date), day: d, inMonth: true })
  }
  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    const date = new Date(viewYear, viewMonth + 1, d)
    cells.push({ iso: toIsoDate(date), day: d, inMonth: false })
  }

  const pickDate = (iso: string) => {
    onChange(iso)
    setOpen(false)
  }

  const quickPicks = [
    { label: "Today", iso: todayIso },
    { label: "Tomorrow", iso: toIsoDate(addDays(today, 1)) },
    { label: "+3 days", iso: toIsoDate(addDays(today, 3)) },
    { label: "Next week", iso: toIsoDate(addDays(today, 7)) },
  ]

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div
        className={cn(
          "flex items-center justify-between h-10 w-full rounded-xl border bg-background px-3.5 text-sm transition-all",
          open
            ? "border-joy-coral ring-2 ring-joy-coral/20"
            : "border-input hover:border-foreground/30"
        )}
      >
        <button
          type="button"
          aria-label={ariaLabel}
          aria-expanded={open}
          onClick={handleToggle}
          className="flex-1 flex items-center gap-2 text-left min-w-0 cursor-pointer"
        >
          <Calendar
            className={cn(
              "w-4 h-4 shrink-0 transition-colors",
              value ? "text-joy-coral" : "text-muted-foreground"
            )}
          />
          <span
            className={cn(
              "truncate tabular",
              value ? "text-foreground font-medium" : "text-muted-foreground"
            )}
          >
            {value ? formatDisplayDate(value) : placeholder}
          </span>
        </button>

        {value && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange("")
            }}
            aria-label="Clear date"
            className="p-0.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute right-0 bottom-full mb-2 z-50 w-68 sm:w-72 rounded-3xl border border-border bg-popover p-3.5 sm:p-4 shadow-2xl space-y-3 animate-in fade-in-0 zoom-in-95 duration-150">
          {/* Quick-Pick Shortcuts (2x2 clean pills — zero truncation on mobile) */}
          <div className="grid grid-cols-2 gap-1.5">
            {quickPicks.map((qp) => {
              const active = value === qp.iso
              return (
                <button
                  key={qp.label}
                  type="button"
                  onClick={() => pickDate(qp.iso)}
                  className={cn(
                    "rounded-full py-1.5 px-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap",
                    active
                      ? "bg-joy-coral text-joy-white"
                      : "bg-muted text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  {qp.label}
                </button>
              )
            })}
          </div>

          {/* Month & Year Navigation */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-heading text-sm font-bold text-foreground">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 text-center">
            {WEEKDAYS.map((day) => (
              <span
                key={day}
                className="text-2xs font-semibold text-muted-foreground py-1"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Calendar Day Grid */}
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {cells.map((cell) => {
              const isSelected = cell.iso === value
              const isToday = cell.iso === todayIso
              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => pickDate(cell.iso)}
                  className={cn(
                    "h-8 w-8 mx-auto rounded-full text-xs tabular transition-all flex items-center justify-center cursor-pointer",
                    isSelected
                      ? "bg-joy-coral text-joy-white font-bold shadow-xs"
                      : isToday
                        ? "ring-1 ring-joy-coral/60 text-joy-coral font-bold hover:bg-joy-coral/12"
                        : cell.inMonth
                          ? "text-foreground font-medium hover:bg-accent"
                          : "text-muted-foreground/40 hover:bg-accent/50"
                  )}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>

          {/* Footer Clear / Today */}
          <div className="flex items-center justify-between pt-2 border-t border-border text-xs">
            <button
              type="button"
              onClick={() => pickDate("")}
              className="font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => pickDate(todayIso)}
              className="font-semibold text-joy-coral hover:underline underline-offset-4 cursor-pointer"
            >
              Jump to today
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
