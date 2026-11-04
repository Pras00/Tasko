import Link from "next/link"
import { getProjects } from "@/actions/project-actions"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreateProjectDialog } from "@/components/project/create-project-dialog"
import { FolderKanban, Users, CheckCircle2, ArrowUpRight } from "lucide-react"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function ProjectsPage() {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/login")
  }

  const projects = await getProjects()

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">Projects</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your workspaces and organize tasks across teams.
          </p>
        </div>
        <CreateProjectDialog />
      </div>

      {/* Projects Grid */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => {
            const isOwner = project.ownerId === session.user?.id

            return (
              <Link key={project.id} href={`/projects/${project.id}`} className="group">
                <Card className="rounded-xl border-border/70 bg-card/80 transition-colors hover:border-primary/40 hover:bg-accent/20 h-full flex flex-col justify-between p-1 shadow-2xs">
                  <CardHeader className="pb-3 px-4 pt-4">
                    <div className="flex items-start justify-between">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <FolderKanban className="w-4 h-4" />
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-[9px] font-mono px-1.5 py-0 rounded-md font-semibold ${
                          isOwner
                            ? "bg-primary/10 text-primary border-primary/20"
                            : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                        }`}
                      >
                        {isOwner ? "OWNER" : "MEMBER"}
                      </Badge>
                    </div>

                    <CardTitle className="text-sm font-semibold mt-3 group-hover:text-primary transition-colors flex items-center justify-between">
                      <span className="truncate">{project.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground group-hover:text-primary shrink-0" />
                    </CardTitle>

                    {project.description && (
                      <CardDescription className="text-xs line-clamp-2 leading-relaxed">
                        {project.description}
                      </CardDescription>
                    )}
                  </CardHeader>

                  <CardContent className="pt-0 px-4 pb-4">
                    {/* Progress Bar */}
                    <div className="space-y-1.5 mb-3">
                      <div className="flex justify-between text-xs text-muted-foreground font-medium">
                        <span>Progress</span>
                        <span className="font-mono tabular-nums text-foreground font-semibold">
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

                    {/* Footer Stats */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2.5 border-t border-border/40 font-mono text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        <span>{project.membersCount} members</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>
                          {project.completedTasksCount}/{project.tasksCount} done
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-xl border border-dashed border-border/70 p-12 text-center bg-card/30 flex flex-col items-center justify-center">
          <div className="p-3 rounded-xl bg-primary/10 text-primary mb-3">
            <FolderKanban className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold">No Projects Found</h3>
          <p className="text-xs text-muted-foreground max-w-sm mt-1 mb-5">
            You don&apos;t belong to any project yet. Create your first project workspace to start managing tasks with your team.
          </p>
          <CreateProjectDialog />
        </div>
      )}
    </div>
  )
}
