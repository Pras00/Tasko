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
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { updateProject } from "@/actions/project-actions"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

interface EditProjectDialogProps {
  projectId: string
  initialName: string
  initialDescription: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditProjectDialog({
  projectId,
  initialName,
  initialDescription,
  open,
  onOpenChange,
}: EditProjectDialogProps) {
  const router = useRouter()
  const [name, setName] = React.useState(initialName)
  const [description, setDescription] = React.useState(initialDescription ?? "")
  const [isLoading, setIsLoading] = React.useState(false)

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setName(initialName)
      setDescription(initialDescription ?? "")
    }
    onOpenChange(nextOpen)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      toast.error("Project name is required")
      return
    }

    try {
      setIsLoading(true)
      const res = await updateProject(projectId, {
        name: name.trim(),
        description: description.trim() || undefined,
      })

      if (res.success) {
        toast.success(res.message)
        onOpenChange(false)
        router.refresh()
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("Failed to update project")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg rounded-3xl p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl font-bold tracking-tight">
              Edit project details<span className="text-joy-coral">.</span>
            </DialogTitle>
            <DialogDescription className="text-sm">
              Update the board name or description for everyone on this project.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="edit-project-name" className="text-sm font-semibold">
                Project name
              </Label>
              <Input
                id="edit-project-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
                className="h-11 rounded-xl text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-project-desc" className="text-sm font-semibold">
                Description{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <textarea
                id="edit-project-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500}
                className="flex min-h-24 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-joy-coral/25 focus-visible:border-joy-coral transition-all"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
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
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save changes</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
