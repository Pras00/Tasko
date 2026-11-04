import { DashboardShell } from "@/components/layout/dashboard-shell"
import { getProjects } from "@/actions/project-actions"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const projects = await getProjects()
  const navProjects = projects.map((p) => ({
    id: p.id,
    name: p.name,
    progressPercent: p.progressPercent,
    tasksCount: p.tasksCount,
  }))

  return <DashboardShell projects={navProjects}>{children}</DashboardShell>
}
