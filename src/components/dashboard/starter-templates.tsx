"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Loader2 } from "lucide-react"
import { toast } from "sonner"
import {
  createStarterProject,
  type StarterTemplateId,
} from "@/actions/project-actions"
import { CreateProjectDialog } from "@/components/projects/create-project-dialog"

const TEMPLATES: ReadonlyArray<{
  id: StarterTemplateId
  tag: string
  title: string
  description: string
  tasksPreview: string
  cardClass: string
  pillClass: string
}> = [
  {
    id: "personal",
    tag: "Personal",
    title: "Weekly Personal Board",
    description: "Plan your top priorities, errands, and weekly wins in one calm board.",
    tasksPreview: "4 starter tasks included",
    cardClass: "bg-joy-coral text-joy-white hover:bg-joy-coral-hover",
    pillClass: "bg-joy-white/20 text-joy-white",
  },
  {
    id: "team-launch",
    tag: "Team",
    title: "Product Launch Plan",
    description: "Organize launch tasks, reviews, and deadlines with clear owners.",
    tasksPreview: "4 starter tasks included",
    cardClass: "bg-joy-cobalt text-joy-white hover:opacity-95",
    pillClass: "bg-joy-white/20 text-joy-white",
  },
  {
    id: "client-work",
    tag: "Client",
    title: "Client Delivery Hub",
    description: "Track deliverables, feedback rounds, and upcoming presentation dates.",
    tasksPreview: "4 starter tasks included",
    cardClass: "bg-joy-emerald text-joy-white hover:opacity-95",
    pillClass: "bg-joy-white/20 text-joy-white",
  },
]

export function StarterTemplates() {
  const router = useRouter()
  const [creatingId, setCreatingId] = React.useState<StarterTemplateId | null>(
    null
  )

  const handleUseTemplate = async (templateId: StarterTemplateId) => {
    try {
      setCreatingId(templateId)
      const res = await createStarterProject(templateId)
      if (res.success && res.data?.id) {
        toast.success(res.message)
        router.push(`/projects/${res.data.id}`)
      } else {
        toast.error(res.message)
        setCreatingId(null)
      }
    } catch {
      toast.error("Something went wrong. Please try again.")
      setCreatingId(null)
    }
  }

  return (
    <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Pick a starter board, or start blank
            <span className="text-joy-coral">.</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
            Your workspace is fresh and ready. Click any template below to spin
            up a board in one second, or create your own from scratch.
          </p>
        </div>
        <div className="shrink-0">
          <CreateProjectDialog />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TEMPLATES.map((tpl) => {
          const isCreating = creatingId === tpl.id
          return (
            <button
              key={tpl.id}
              type="button"
              disabled={creatingId !== null}
              onClick={() => handleUseTemplate(tpl.id)}
              className={`rounded-3xl p-6 text-left flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 shadow-sm disabled:opacity-70 cursor-pointer group ${tpl.cardClass}`}
            >
              <div className="space-y-3">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${tpl.pillClass}`}
                >
                  {tpl.tag}
                </span>
                <h3 className="font-heading text-xl font-bold leading-snug">
                  {tpl.title}
                </h3>
                <p className="text-sm opacity-90 leading-relaxed">
                  {tpl.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/20 flex items-center justify-between text-xs font-semibold">
                <span className="opacity-90">{tpl.tasksPreview}</span>
                {isCreating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                )}
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
