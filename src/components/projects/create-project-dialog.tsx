"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createProject } from "@/actions/project-actions"
import { toast } from "sonner"
import { Plus, Loader2 } from "lucide-react"

interface CreateProjectDialogProps {
  trigger?: React.ReactElement
}

export function CreateProjectDialog({ trigger }: CreateProjectDialogProps) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      toast.error("Please enter a project name")
      return
    }

    try {
      setIsLoading(true)
      const res = await createProject({
        name: name.trim(),
        description: description.trim() || undefined,
      })

      if (res.success) {
        toast.success(res.message)
        setName("")
        setDescription("")
        setOpen(false)
        router.push(`/projects/${res.data.id}`)
        router.refresh()
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("An error occurred while creating the project")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          trigger ?? (
            <Button className="bg-joy-coral hover:bg-joy-coral-hover text-joy-white gap-2 rounded-full h-10 px-5 text-sm font-semibold cursor-pointer">
              <Plus className="w-4 h-4" />
              <span>New project</span>
            </Button>
          )
        }
      />
      <DialogContent className="sm:max-w-lg rounded-3xl p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl font-bold tracking-tight">
              Create a new board<span className="text-joy-coral">.</span>
            </DialogTitle>
            <DialogDescription className="text-sm">
              Keep tasks, teammates, and upcoming deadlines together in one
              shared space.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="project-name" className="text-sm font-semibold">
                Project name
              </Label>
              <Input
                id="project-name"
                placeholder="e.g. Spring Website Launch"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-11 rounded-xl text-sm"
                maxLength={100}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-desc" className="text-sm font-semibold">
                Description{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <textarea
                id="project-desc"
                placeholder="What are you working on in this board?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="flex min-h-24 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-joy-coral/25 focus-visible:border-joy-coral transition-all"
                maxLength={500}
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="rounded-full h-10 px-5 text-sm cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="rounded-full h-10 px-6 bg-joy-coral hover:bg-joy-coral-hover text-joy-white gap-2 text-sm font-semibold cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating...</span>
                </>
              ) : (
                <span>Create board</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
