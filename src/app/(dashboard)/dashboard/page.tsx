import Link from "next/link"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { getDashboardMetrics } from "@/actions/dashboard-actions"
import { CreateProjectDialog } from "@/components/projects/create-project-dialog"
import { FocusTaskQueue } from "@/components/dashboard/focus-task-queue"
import { StarterTemplates } from "@/components/dashboard/starter-templates"
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react"

const BOARD_ACCENTS = [
  "bg-joy-coral",
  "bg-joy-cobalt",
  "bg-joy-marigold",
  "bg-joy-emerald",
] as const

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/login")
  }

  const metrics = await getDashboardMetrics()
  if (!metrics) {
    redirect("/login")
  }

  const userName = session.user.name
    ? session.user.name.split(" ")[0]
    : "there"

  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })

  const total = metrics.totalTasks > 0 ? metrics.totalTasks : 1
  const todoPct = Math.round((metrics.todoTasks / total) * 100)
  const doingPct = Math.round((metrics.inProgressTasks / total) * 100)
  const reviewingPct = Math.round((metrics.inReviewTasks / total) * 100)
  const donePct = Math.round((metrics.completedTasks / total) * 100)

  const hasProjects = metrics.totalProjects > 0

  return (
    <div className="space-y-8 pb-12">
      {/* Warm, Spacious Editorial Greeting */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-muted-foreground">
            {todayLabel}
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
            Welcome back, {userName}
            <span className="text-joy-coral">.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
            {hasProjects ? (
              <>
                You have{" "}
                <strong className="font-semibold text-foreground">
                  {metrics.inProgressTasks}{" "}
                  {metrics.inProgressTasks === 1 ? "task" : "tasks"} in progress
                </strong>{" "}
                across{" "}
                <strong className="font-semibold text-foreground">
                  {metrics.totalProjects}{" "}
                  {metrics.totalProjects === 1 ? "board" : "boards"}
                </strong>
                .
              </>
            ) : (
              "Let's set up your first board so everything stays clear and calm."
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <CreateProjectDialog />
          {metrics.recentProjects[0] && (
            <Link
              href={`/projects/${metrics.recentProjects[0].id}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card hover:border-joy-coral/40 px-5 h-10 text-sm font-semibold text-foreground transition-colors"
            >
              <span>Open latest board</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      {/* Actionable Overdue Notice */}
      {metrics.overdueTasksCount > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-joy-coral/30 bg-joy-coral/8 text-foreground">
          <div className="flex items-center gap-3 text-sm font-medium">
            <AlertTriangle className="w-5 h-5 text-joy-coral shrink-0" />
            <span>
              <strong className="font-bold">
                {metrics.overdueTasksCount}{" "}
                {metrics.overdueTasksCount === 1 ? "task is" : "tasks are"}{" "}
                overdue
              </strong>{" "}
              — give them a quick look or reschedule.
            </span>
          </div>
          {metrics.urgentTasks[0] && (
            <Link
              href={`/projects/${metrics.urgentTasks[0].projectId}`}
              className="text-sm font-semibold text-joy-coral hover:underline underline-offset-4 shrink-0"
            >
              Review now &rarr;
            </Link>
          )}
        </div>
      )}

      {/* First-Time Onboarding OR Active Workspace Overview */}
      {!hasProjects ? (
        <StarterTemplates />
      ) : (
        <>
          {/* 4 Friendly Summary Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-joy-coral" />
                <span>Boards</span>
              </div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold tabular text-foreground">
                {metrics.totalProjects}
              </p>
              <p className="text-xs text-muted-foreground">Active workspaces</p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-joy-cobalt" />
                <span>Doing</span>
              </div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold tabular text-foreground">
                {metrics.inProgressTasks}
              </p>
              <p className="text-xs text-muted-foreground">In motion right now</p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-joy-emerald" />
                <span>Done</span>
              </div>
              <div className="flex items-baseline gap-2.5">
                <p className="font-heading text-3xl sm:text-4xl font-extrabold tabular text-foreground">
                  {metrics.completedTasks}
                </p>
                <span className="rounded-full bg-joy-emerald/15 text-joy-emerald px-2.5 py-0.5 text-xs font-bold tabular">
                  {metrics.completionRate}%
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Finished tasks</p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-joy-marigold" />
                <span>Due Soon</span>
              </div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold tabular text-foreground">
                {metrics.overdueTasksCount + metrics.dueSoonTasksCount}
              </p>
              <p className="text-xs text-muted-foreground">
                {metrics.overdueTasksCount} overdue &bull;{" "}
                {metrics.dueSoonTasksCount} next 48h
              </p>
            </div>
          </div>

          {/* Your Progress Track (Unified 4-Color Bar) */}
          <section className="rounded-3xl border border-border bg-card p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-bold text-foreground">
                  Your Progress
                </h2>
                <p className="text-sm text-muted-foreground">
                  {metrics.completedTasks} of {metrics.totalTasks} total tasks
                  completed across all boards.
                </p>
              </div>
              <span className="font-heading text-2xl font-extrabold tabular text-foreground">
                {metrics.completionRate}%
              </span>
            </div>

            <div className="h-3.5 w-full rounded-full bg-muted overflow-hidden flex gap-1 p-0.5">
              {todoPct > 0 && (
                <div
                  className="h-full first:rounded-l-full last:rounded-r-full bg-joy-coral transition-all duration-500"
                  style={{ width: `${todoPct}%` }}
                  title={`To Do: ${metrics.todoTasks}`}
                />
              )}
              {doingPct > 0 && (
                <div
                  className="h-full first:rounded-l-full last:rounded-r-full bg-joy-cobalt transition-all duration-500"
                  style={{ width: `${doingPct}%` }}
                  title={`Doing: ${metrics.inProgressTasks}`}
                />
              )}
              {reviewingPct > 0 && (
                <div
                  className="h-full first:rounded-l-full last:rounded-r-full bg-joy-marigold transition-all duration-500"
                  style={{ width: `${reviewingPct}%` }}
                  title={`Reviewing: ${metrics.inReviewTasks}`}
                />
              )}
              {donePct > 0 && (
                <div
                  className="h-full first:rounded-l-full last:rounded-r-full bg-joy-emerald transition-all duration-500"
                  style={{ width: `${donePct}%` }}
                  title={`Done: ${metrics.completedTasks}`}
                />
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {[
                { label: "To Do", count: metrics.todoTasks, dot: "bg-joy-coral" },
                { label: "Doing", count: metrics.inProgressTasks, dot: "bg-joy-cobalt" },
                { label: "Reviewing", count: metrics.inReviewTasks, dot: "bg-joy-marigold" },
                { label: "Done", count: metrics.completedTasks, dot: "bg-joy-emerald" },
              ].map((stage) => (
                <div
                  key={stage.label}
                  className="flex items-center justify-between rounded-2xl bg-muted/60 px-3.5 py-2.5 text-sm"
                >
                  <span className="flex items-center gap-2 font-medium text-muted-foreground">
                    <span className={`h-2.5 w-2.5 rounded-full ${stage.dot}`} />
                    {stage.label}
                  </span>
                  <span className="font-bold tabular text-foreground">
                    {stage.count}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Main 2-Col Split: Your Boards + Up Next Focus Queue */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <section className="lg:col-span-2 rounded-3xl border border-border bg-card p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-lg font-bold text-foreground">
                    Your Boards
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Jump back into your active projects.
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-joy-coral transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View all</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {metrics.recentProjects.map((project, idx) => {
                  const accent = BOARD_ACCENTS[idx % BOARD_ACCENTS.length]
                  return (
                    <Link
                      key={project.id}
                      href={`/projects/${project.id}`}
                      className="rounded-2xl border border-border bg-background/60 p-5 hover:border-joy-coral/45 hover:-translate-y-0.5 transition-all group flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`h-3 w-3 rounded-full shrink-0 ${accent}`}
                            />
                            <h3 className="font-heading text-base font-bold text-foreground group-hover:text-joy-coral transition-colors truncate">
                              {project.name}
                            </h3>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-joy-coral transition-colors shrink-0" />
                        </div>
                        {project.description && (
                          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                            {project.description}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2 pt-3 border-t border-border/70">
                        <div className="flex justify-between text-xs font-medium text-muted-foreground">
                          <span>
                            {project.membersCount}{" "}
                            {project.membersCount === 1 ? "member" : "members"}
                          </span>
                          <span className="font-bold tabular text-foreground">
                            {project.progressPercent}%
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${accent}`}
                            style={{ width: `${project.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>

            <div className="lg:col-span-1">
              <FocusTaskQueue initialTasks={metrics.urgentTasks} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
