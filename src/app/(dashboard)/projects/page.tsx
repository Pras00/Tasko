import Link from "next/link"
import { getProjects } from "@/actions/project-actions"
import { CreateProjectDialog } from "@/components/projects/create-project-dialog"
import { StarterTemplates } from "@/components/dashboard/starter-templates"
import { Users, CheckCircle2, ArrowUpRight } from "lucide-react"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

const BOARD_ACCENTS = [
  "bg-joy-coral",
  "bg-joy-cobalt",
  "bg-joy-marigold",
  "bg-joy-emerald",
] as const

export default async function ProjectsPage() {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/login")
  }

  const projects = await getProjects()

  return (
    <div className="space-y-8 pb-12">
      {/* Friendly Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Projects<span className="text-joy-coral">.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Keep every team project and personal board neatly separated.
          </p>
        </div>
        <CreateProjectDialog />
      </div>

      {/* Projects Grid OR Friendly Starter Templates */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, idx) => {
            const isOwner = project.ownerId === session.user?.id
            const accent = BOARD_ACCENTS[idx % BOARD_ACCENTS.length]

            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group rounded-3xl border border-border bg-card p-6 hover:border-joy-coral/45 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`h-3 w-3 rounded-full ${accent}`} />
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isOwner
                          ? "bg-joy-coral/12 text-joy-coral"
                          : "bg-joy-emerald/12 text-joy-emerald"
                      }`}
                    >
                      {isOwner ? "Owner" : "Member"}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-heading text-lg font-bold text-foreground group-hover:text-joy-coral transition-colors truncate">
                      {project.name}
                    </h2>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-joy-coral transition-colors shrink-0 mt-1" />
                  </div>

                  {project.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  )}
                </div>

                <div className="space-y-3 pt-4 border-t border-border/70">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-muted-foreground">
                      <span>Progress</span>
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

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      {project.membersCount}{" "}
                      {project.membersCount === 1 ? "member" : "members"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-joy-emerald" />
                      {project.completedTasksCount}/{project.tasksCount} done
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <StarterTemplates />
      )}
    </div>
  )
}
