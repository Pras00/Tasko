import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Kanban,
  Clock,
  Users,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Search,
  Check,
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/20">
      {/* Global Navigation */}
      <Header />

      {/* Hero Section */}
      <section className="relative pt-16 pb-16 md:pt-24 md:pb-20 overflow-hidden">
        {/* Subtle Architectural Grid Texture */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(99,102,241,0.08),transparent_70%)] -z-10" />

        <div className="container mx-auto max-w-6xl px-4 sm:px-6 text-center">
          {/* Status Chip */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-accent/40 px-3 py-1 text-xs font-medium text-foreground mb-6 shadow-2xs">
            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Tasko &bull; Fast, Focused Kanban</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-[1.08]">
            Organize team projects with clarity and speed.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            A high-performance project management workspace. Plan sprints, drag cards across fluid workflows, assign team members, and stay ahead of deadlines without friction.
          </p>

          {/* CTA Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/register">
              <Button
                size="lg"
                className="h-11 px-6 rounded-xl font-semibold text-xs sm:text-sm shadow-sm gap-2"
              >
                <span>Get Started for Free</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                variant="outline"
                size="lg"
                className="h-11 px-6 rounded-xl border-border/80 text-xs sm:text-sm font-semibold gap-2 hover:bg-accent"
              >
                <span>Explore Demo Dashboard</span>
              </Button>
            </Link>
          </div>

          {/* Quick Pillars Micro-Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground font-mono">
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>Zero-lag Fractional DND</span>
            </span>
            <span className="text-border hidden sm:inline">&bull;</span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>Multi-Role Access Control</span>
            </span>
            <span className="text-border hidden sm:inline">&bull;</span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>Smart Deadline Triage</span>
            </span>
            <span className="text-border hidden sm:inline">&bull;</span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>Dark &amp; Light Native</span>
            </span>
          </div>

          {/* Tangible Product Showcase: Real Desktop Kanban Window */}
          <div className="mt-12 max-w-5xl mx-auto rounded-2xl border border-border/80 bg-card p-3 sm:p-5 shadow-xl text-left ring-1 ring-border/40">
            {/* Window Bar Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-4 border-b border-border/50 gap-2 px-1">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                  <span className="text-foreground font-semibold">Workspace</span>
                  <span>/</span>
                  <span>Sprint Board 2.0</span>
                </div>
              </div>

              {/* Window Tools Strip */}
              <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/60 text-[11px]">
                  <Search className="w-3 h-3" />
                  <span>Filter tasks...</span>
                </div>
                <Badge variant="outline" className="text-[10px] font-mono px-1.5 py-0 rounded border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10">
                  Sprint Active
                </Badge>
              </div>
            </div>

            {/* 3-Column Kanban Interactive Mockup */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {/* Column 1: To Do */}
              <div className="rounded-xl border border-border/60 bg-muted/30 p-3 flex flex-col gap-2.5">
                <div className="flex items-center justify-between pb-1.5 border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-sky-500" />
                    <span className="text-xs font-semibold uppercase tracking-wider">To Do</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0 rounded bg-background border border-border/60 text-muted-foreground font-medium">
                    2
                  </span>
                </div>

                {/* Card 1 */}
                <div className="p-3 rounded-lg border border-border/70 bg-card shadow-2xs space-y-2 hover:border-primary/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[9px] font-mono font-medium rounded px-1.5 py-0 border-blue-500/20 text-blue-600 dark:text-blue-400 bg-blue-500/10">
                      MEDIUM
                    </Badge>
                    <span className="text-[10px] font-mono text-muted-foreground">TK-101</span>
                  </div>
                  <h4 className="text-xs font-semibold text-foreground">Audit accessibility for screen readers &amp; WCAG AA</h4>
                  <div className="flex items-center justify-between pt-1 border-t border-border/40 text-[11px] text-muted-foreground font-mono">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-muted-foreground" />
                      <span>Oct 14</span>
                    </div>
                    <span className="font-semibold text-foreground">Alex</span>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="p-3 rounded-lg border border-border/70 bg-card shadow-2xs space-y-2 hover:border-primary/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[9px] font-mono font-medium rounded px-1.5 py-0 border-slate-500/20 text-slate-600 dark:text-slate-400 bg-slate-500/10">
                      LOW
                    </Badge>
                    <span className="text-[10px] font-mono text-muted-foreground">TK-102</span>
                  </div>
                  <h4 className="text-xs font-semibold text-foreground">Update profile avatar upload modal &amp; settings</h4>
                  <div className="flex items-center justify-between pt-1 border-t border-border/40 text-[11px] text-muted-foreground font-mono">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-muted-foreground" />
                      <span>Oct 18</span>
                    </div>
                    <span className="font-semibold text-foreground">Maya</span>
                  </div>
                </div>
              </div>

              {/* Column 2: In Progress */}
              <div className="rounded-xl border border-border/60 bg-muted/30 p-3 flex flex-col gap-2.5">
                <div className="flex items-center justify-between pb-1.5 border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span className="text-xs font-semibold uppercase tracking-wider">In Progress</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0 rounded bg-background border border-border/60 text-muted-foreground font-medium">
                    1
                  </span>
                </div>

                {/* Card 3 (Elevated Active Card) */}
                <div className="p-3 rounded-lg border border-primary/50 bg-card shadow-xs space-y-2 ring-1 ring-primary/20">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[9px] font-mono font-medium rounded px-1.5 py-0 border-rose-500/30 text-rose-600 dark:text-rose-400 bg-rose-500/10">
                      URGENT
                    </Badge>
                    <span className="text-[10px] font-mono text-muted-foreground">TK-103</span>
                  </div>
                  <h4 className="text-xs font-semibold text-foreground">Refactor query indexing &amp; connection pooling</h4>
                  <div className="flex items-center justify-between pt-1 border-t border-border/40 text-[11px] text-muted-foreground font-mono">
                    <div className="flex items-center gap-1 text-rose-600 dark:text-rose-400 font-semibold">
                      <AlertCircle className="w-3 h-3" />
                      <span>Due Today</span>
                    </div>
                    <span className="font-semibold text-primary">Prasetyo</span>
                  </div>
                </div>
              </div>

              {/* Column 3: Done */}
              <div className="rounded-xl border border-border/60 bg-muted/30 p-3 flex flex-col gap-2.5">
                <div className="flex items-center justify-between pb-1.5 border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Done</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0 rounded bg-background border border-border/60 text-muted-foreground font-medium">
                    2
                  </span>
                </div>

                {/* Card 4 */}
                <div className="p-3 rounded-lg border border-border/70 bg-card/70 opacity-90 space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[9px] font-mono font-medium rounded px-1.5 py-0 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10">
                      HIGH
                    </Badge>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <h4 className="text-xs font-semibold text-foreground line-through opacity-80">Implement role-based authorization guardrails</h4>
                  <div className="flex items-center justify-between pt-1 border-t border-border/40 text-[11px] text-muted-foreground font-mono">
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Shipped</span>
                    <span className="font-semibold text-foreground">Sarah</span>
                  </div>
                </div>

                {/* Card 5 */}
                <div className="p-3 rounded-lg border border-border/70 bg-card/70 opacity-90 space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[9px] font-mono font-medium rounded px-1.5 py-0 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10">
                      HIGH
                    </Badge>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <h4 className="text-xs font-semibold text-foreground line-through opacity-80">Finalize design tokens and accessibility audit</h4>
                  <div className="flex items-center justify-between pt-1 border-t border-border/40 text-[11px] text-muted-foreground font-mono">
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Shipped</span>
                    <span className="font-semibold text-foreground">Prasetyo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Value Narrative Section */}
      <section id="features" className="py-20 border-t border-border/50 bg-accent/20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Built for speed, simplicity, and focused execution
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Everything high-velocity product teams need to ship deliverables without bloated configuration overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pillar 1 */}
            <div className="p-6 rounded-2xl border border-border/70 bg-card space-y-3.5 shadow-2xs hover:border-primary/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Kanban className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-foreground">Fluid Drag &amp; Drop Kanban</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Move tasks across To Do, In Progress, In Review, and Done with zero-latency optimistic UI updates and mathematical midpoint fractional ordering.
              </p>
              <div className="pt-2 border-t border-border/40 flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span>Zero-latency card interactions</span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-6 rounded-2xl border border-border/70 bg-card space-y-3.5 shadow-2xs hover:border-primary/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-foreground">Role-Based Team Workspaces</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Organize multiple active projects with Owner, Admin, and Member permissions. Assign tasks with clear individual ownership and email lookups.
              </p>
              <div className="pt-2 border-t border-border/40 flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span>Granular access permissions</span>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="p-6 rounded-2xl border border-border/70 bg-card space-y-3.5 shadow-2xs hover:border-primary/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-foreground">Intelligent Deadline Triage</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Automatic overdue detection and 48-hour due soon alerts keep your sprints on schedule before deliverables slip past deadlines.
              </p>
              <div className="pt-2 border-t border-border/40 flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span>Automated urgency triage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Pre-Footer Banner */}
      <section className="py-16 border-t border-border/50 bg-background">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Ready to streamline your sprint workflow?
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            Get started immediately or explore our live demo accounts to experience the speed of Tasko.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/register">
              <Button size="lg" className="h-10 px-6 rounded-xl text-xs font-semibold gap-1.5">
                <span>Create Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg" className="h-10 px-6 rounded-xl text-xs font-semibold">
                Open Dashboard Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Rich Multi-Column Professional Footer */}
      <footer className="border-t border-border/60 bg-card/60 pt-12 pb-8 text-xs text-muted-foreground">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-border/40">
            {/* Col 1 & 2: Brand & Identity */}
            <div className="lg:col-span-2 space-y-3">
              <Logo />
              <p className="text-xs text-muted-foreground max-w-sm leading-relaxed mt-2">
                A modern, focused Kanban workspace designed for high-velocity teams. Built for sprint clarity, intuitive task coordination, and effortless collaboration.
              </p>
              <div className="flex items-center gap-2 pt-1 font-mono text-[11px]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>All Systems Operational</span>
                <span className="text-border">&bull;</span>
                <span>v2.0</span>
              </div>
            </div>

            {/* Col 3: Workspaces */}
            <div className="space-y-2.5">
              <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider">Product</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/dashboard" className="hover:text-foreground transition-colors">
                    Dashboard Cockpit
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-foreground transition-colors">
                    Project Workspaces
                  </Link>
                </li>
                <li>
                  <a href="#features" className="hover:text-foreground transition-colors">
                    Kanban Board
                  </a>
                </li>
                <li>
                  <Link href="/settings" className="hover:text-foreground transition-colors">
                    Theme &amp; Settings
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Capabilities */}
            <div className="space-y-2.5">
              <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider">Capabilities</h4>
              <ul className="space-y-2">
                <li>
                  <span className="text-muted-foreground/90">Fluid Task Reordering</span>
                </li>
                <li>
                  <span className="text-muted-foreground/90">Role-Based Access Control</span>
                </li>
                <li>
                  <span className="text-muted-foreground/90">Overdue Deadline Triage</span>
                </li>
                <li>
                  <span className="text-muted-foreground/90">Tabular Metric Numerals</span>
                </li>
              </ul>
            </div>

            {/* Col 5: Resources (Replacing Tech Stack) */}
            <div className="space-y-2.5">
              <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <span className="text-muted-foreground/90 hover:text-foreground transition-colors cursor-pointer">Documentation</span>
                </li>
                <li>
                  <span className="text-muted-foreground/90 hover:text-foreground transition-colors cursor-pointer">Keyboard Shortcuts</span>
                </li>
                <li>
                  <span className="text-muted-foreground/90 hover:text-foreground transition-colors cursor-pointer">Release Changelog</span>
                </li>
                <li>
                  <span className="text-muted-foreground/90 hover:text-foreground transition-colors cursor-pointer">Security &amp; Privacy</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Strip (No login/logout links) */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-muted-foreground/80">
            <p>
              &copy; {new Date().getFullYear()} Tasko &bull; Built with precision. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>&bull;</span>
              <span>Terms of Service</span>
              <span>&bull;</span>
              <span>System Documentation</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
