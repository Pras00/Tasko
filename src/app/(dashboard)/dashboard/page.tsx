import Link from "next/link"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { getDashboardMetrics } from "@/actions/dashboard-actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreateProjectDialog } from "@/components/project/create-project-dialog"
import { FocusTaskQueue } from "@/components/dashboard/focus-task-queue"
import {
  FolderKanban,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  Kanban,
  ArrowUpRight,
  Activity,
} from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/login")
  }

  const metrics = await getDashboardMetrics()
  if (!metrics) {
    redirect("/login")
  }

  const userName = session.user.name ? session.user.name.split(" ")[0] : "Team"

  // Calculate percentages for workflow distribution
  const total = metrics.totalTasks > 0 ? metrics.totalTasks : 1
  const todoPct = Math.round((metrics.todoTasks / total) * 100)
  const inProgressPct = Math.round((metrics.inProgressTasks / total) * 100)
  const inReviewPct = Math.round((metrics.inReviewTasks / total) * 100)
  const donePct = Math.round((metrics.completedTasks / total) * 100)

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Daily Sprint Cockpit (Refined Linear-Style Executive Header) */}
      <div className="rounded-2xl border border-border/70 bg-card p-6 sm:p-7 shadow-xs relative overflow-hidden">
        {/* Subtle Ambient Background Flare */}
        <div className="pointer-events-none absolute -top-12 -right-12 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Workspace Live</span>
              <span className="text-border">•</span>
              <span>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Welcome back, {userName}
            </h1>

            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed">
              Sprint overview: <span className="font-semibold text-foreground">{metrics.inProgressTasks} tasks</span> in active development across{" "}
              <span className="font-semibold text-foreground">{metrics.totalProjects} project boards</span>.
            </p>
          </div>

          {/* Action Strip */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 pt-2 lg:pt-0">
            <CreateProjectDialog />
            <Link href="/projects">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl border-border/80 text-xs font-semibold gap-1.5 h-9 hover:bg-accent"
              >
                <FolderKanban className="w-3.5 h-3.5 text-muted-foreground" />
                <span>All Projects</span>
              </Button>
            </Link>
            {metrics.recentProjects[0] && (
              <Link href={`/projects/${metrics.recentProjects[0].id}`}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-xl text-xs font-semibold text-primary hover:bg-accent gap-1.5 h-9"
                >
                  <Kanban className="w-3.5 h-3.5" />
                  <span>Latest Board</span>
                  <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Actionable Overdue Alert Banner */}
        {metrics.overdueTasksCount > 0 && (
          <div className="mt-5 flex items-center justify-between gap-3 p-3.5 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-700 dark:text-rose-300">
            <div className="flex items-center gap-2.5 text-xs font-medium min-w-0">
              <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
              <span className="truncate">
                <strong className="font-semibold">{metrics.overdueTasksCount} overdue tasks</strong> require immediate attention or rescheduling.
              </span>
            </div>
            {metrics.urgentTasks[0] && (
              <Link
                href={`/projects/${metrics.urgentTasks[0].projectId}`}
                className="text-xs font-semibold underline underline-offset-4 hover:text-rose-800 dark:hover:text-rose-200 shrink-0"
              >
                Review now
              </Link>
            )}
          </div>
        )}
      </div>

      {/* 2. Metrics Overview Row (High Scannability with Linear Craft) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Projects */}
        <Card className="rounded-2xl border-border/70 bg-card/80 shadow-xs hover:border-primary/40 hover:shadow-sm transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-5">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Total Projects
            </CardTitle>
            <div className="p-1.5 rounded-lg bg-muted text-muted-foreground group-hover:text-primary transition-colors">
              <FolderKanban className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="px-5 pb-4">
            <div className="text-3xl font-extrabold font-mono tabular-nums tracking-tight text-foreground">
              {metrics.totalProjects}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Active workspaces
            </p>
          </CardContent>
        </Card>

        {/* In Progress */}
        <Card className="rounded-2xl border-border/70 bg-card/80 shadow-xs hover:border-primary/40 hover:shadow-sm transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-5">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              In Progress
            </CardTitle>
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-500">
              <Clock className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="px-5 pb-4">
            <div className="text-3xl font-extrabold font-mono tabular-nums tracking-tight text-foreground flex items-center gap-2">
              <span>{metrics.inProgressTasks}</span>
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Tasks in active sprint
            </p>
          </CardContent>
        </Card>

        {/* Completed */}
        <Card className="rounded-2xl border-border/70 bg-card/80 shadow-xs hover:border-primary/40 hover:shadow-sm transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-5">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Completed
            </CardTitle>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-500">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="px-5 pb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold font-mono tabular-nums tracking-tight text-foreground">
                {metrics.completedTasks}
              </span>
              <Badge
                variant="outline"
                className="text-[11px] font-mono px-1.5 py-0 rounded-md border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 font-semibold"
              >
                {metrics.completionRate}%
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Shipped sprint items
            </p>
          </CardContent>
        </Card>

        {/* Urgent & Due Soon */}
        <Card className="rounded-2xl border-border/70 bg-card/80 shadow-xs hover:border-primary/40 hover:shadow-sm transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-5">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Needs Attention
            </CardTitle>
            <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="px-5 pb-4">
            <div className="text-3xl font-extrabold font-mono tabular-nums tracking-tight text-foreground">
              {metrics.overdueTasksCount + metrics.dueSoonTasksCount}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {metrics.overdueTasksCount} overdue • {metrics.dueSoonTasksCount} due soon
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 3. Sprint Velocity & Workflow Distribution Hub (Unified Donut + Segmented Track) */}
      <Card className="rounded-2xl border-border/70 bg-card/80 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left: Tactile Donut Velocity Gauge */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0 lg:border-r lg:border-border/60 lg:pr-8">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-muted/60"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-emerald-500"
                  strokeDasharray={`${metrics.completionRate}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs sm:text-sm font-extrabold font-mono text-foreground">
                  {metrics.completionRate}%
                </span>
                <span className="text-[8px] font-mono text-muted-foreground uppercase">Rate</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" />
                <h4 className="text-sm font-bold text-foreground">Sprint Velocity</h4>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {metrics.completedTasks} of {metrics.totalTasks} total tasks completed
              </p>
              <div className="flex items-center gap-2 pt-0.5 text-[11px] font-mono text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Done ({donePct}%)</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>Active ({inProgressPct}%)</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Segmented Workflow Breakdown Track */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-foreground uppercase tracking-wider text-[11px]">
                Workflow Distribution
              </span>
              <span className="font-mono text-muted-foreground text-[11px]">
                {metrics.totalTasks} tasks tracked
              </span>
            </div>

            {/* Seamless Segmented Progress Track */}
            <div className="h-3 w-full rounded-full bg-muted/70 overflow-hidden flex gap-0.5">
              {todoPct > 0 && (
                <div
                  className="h-full bg-sky-500 transition-all duration-300"
                  style={{ width: `${todoPct}%` }}
                  title={`To Do: ${metrics.todoTasks} (${todoPct}%)`}
                />
              )}
              {inProgressPct > 0 && (
                <div
                  className="h-full bg-amber-500 transition-all duration-300"
                  style={{ width: `${inProgressPct}%` }}
                  title={`In Progress: ${metrics.inProgressTasks} (${inProgressPct}%)`}
                />
              )}
              {inReviewPct > 0 && (
                <div
                  className="h-full bg-violet-500 transition-all duration-300"
                  style={{ width: `${inReviewPct}%` }}
                  title={`In Review: ${metrics.inReviewTasks} (${inReviewPct}%)`}
                />
              )}
              {donePct > 0 && (
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${donePct}%` }}
                  title={`Done: ${metrics.completedTasks} (${donePct}%)`}
                />
              )}
            </div>

            {/* Micro Indicator Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
              <div className="p-2 rounded-xl bg-muted/30 border border-border/50 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-sky-500" />
                  To Do
                </span>
                <span className="font-mono font-semibold text-foreground text-[11px]">{metrics.todoTasks}</span>
              </div>

              <div className="p-2 rounded-xl bg-muted/30 border border-border/50 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  In Progress
                </span>
                <span className="font-mono font-semibold text-foreground text-[11px]">{metrics.inProgressTasks}</span>
              </div>

              <div className="p-2 rounded-xl bg-muted/30 border border-border/50 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-violet-500" />
                  In Review
                </span>
                <span className="font-mono font-semibold text-foreground text-[11px]">{metrics.inReviewTasks}</span>
              </div>

              <div className="p-2 rounded-xl bg-muted/30 border border-border/50 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Done
                </span>
                <span className="font-mono font-semibold text-foreground text-[11px]">{metrics.completedTasks}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* 4. Main Grid: Active Projects (2 Cols) & Interactive Action Queue (1 Col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Projects Showcase (2 Cols) */}
        <Card className="lg:col-span-2 rounded-2xl border-border/70 bg-card/80">
          <CardHeader className="flex flex-row items-center justify-between pb-3 pt-5 px-5">
            <div>
              <CardTitle className="text-sm sm:text-base font-bold">Active Projects</CardTitle>
              <CardDescription className="text-xs">
                Jump into your ongoing Kanban workflows
              </CardDescription>
            </div>
            <Link href="/projects">
              <Button variant="ghost" size="sm" className="gap-1 text-xs text-muted-foreground hover:text-foreground">
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            {metrics.recentProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {metrics.recentProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="p-4 rounded-xl border border-border/60 bg-background/50 hover:border-primary/40 hover:bg-accent/30 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                          <h4 className="font-semibold text-xs sm:text-sm group-hover:text-primary transition-colors truncate text-foreground">
                            {project.name}
                          </h4>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </div>
                      {project.description && (
                        <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                          {project.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-border/40 space-y-1.5">
                      <div className="flex justify-between text-xs text-muted-foreground font-medium">
                        <span className="text-[11px]">{project.membersCount} members</span>
                        <span className="font-mono tabular-nums text-foreground font-semibold text-[11px]">
                          {project.progressPercent}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-300"
                          style={{ width: `${project.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center rounded-xl border border-dashed border-border/70 space-y-2">
                <p className="text-xs text-muted-foreground">No projects found in workspace</p>
                <CreateProjectDialog />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Interactive Actionable Task Queue (1 Col) */}
        <div className="lg:col-span-1">
          <FocusTaskQueue initialTasks={metrics.urgentTasks} />
        </div>
      </div>
    </div>
  )
}
