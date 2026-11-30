"use client"

import * as React from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { UserNav } from "@/components/layout/user-nav"
import { CommandSearch } from "@/components/layout/command-search"
import type { NavProject } from "@/types"

interface DashboardShellProps {
  children: React.ReactNode
  projects?: NavProject[]
}

export function DashboardShell({
  children,
  projects = [],
}: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false)

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 shrink-0">
        <Sidebar projects={projects} className="fixed inset-y-0 left-0 z-30" />
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 transform bg-sidebar shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-end p-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          <Sidebar
            projects={projects}
            onNavigate={() => setMobileOpen(false)}
            className="border-none w-full"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Clean Editorial Top App Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border/70 bg-background/90 px-4 sm:px-6 lg:px-10 backdrop-blur-md gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-xl cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </Button>

            <CommandSearch projects={projects} />
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="h-5 w-px bg-border" />
            <UserNav />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 sm:py-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
