"use client"

import * as React from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { updateProfileName } from "@/actions/auth-actions"
import { toast } from "sonner"
import { Loader2, Lock } from "lucide-react"
import { getInitials } from "@/lib/utils"

interface EditProfileDialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactElement
  currentName?: string
  email?: string
  image?: string | null
}

export function EditProfileDialog({
  open: controlledOpen,
  onOpenChange: setControlledOpen,
  trigger,
  currentName = "",
  email = "",
  image,
}: EditProfileDialogProps) {
  const { data: session, update } = useSession()
  const router = useRouter()

  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (isControlled) {
        setControlledOpen?.(next)
      } else {
        setUncontrolledOpen(next)
      }
    },
    [isControlled, setControlledOpen]
  )

  const initialName = currentName || session?.user?.name || ""
  const userEmail = email || session?.user?.email || ""
  const userImage = image || session?.user?.image || ""

  const [name, setName] = React.useState(initialName)
  const [prevOpen, setPrevOpen] = React.useState(open)
  const [prevInitialName, setPrevInitialName] = React.useState(initialName)
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState("")

  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) {
      setName(initialName)
      setError("")
    }
  } else if (initialName !== prevInitialName) {
    setPrevInitialName(initialName)
    setName(initialName)
  }

  const previewInitials = getInitials(name, "TK")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = name.trim()

    if (!trimmed) {
      setError("Please enter your name")
      return
    }

    if (trimmed.length < 2) {
      setError("Name must be at least 2 characters")
      return
    }

    if (trimmed.length > 50) {
      setError("Name cannot exceed 50 characters")
      return
    }

    try {
      setIsLoading(true)
      setError("")

      const res = await updateProfileName(trimmed)

      if (res.success) {
        await update({ name: res.data.newName })
        toast.success(res.message)
        setOpen(false)
        router.refresh()
      } else {
        setError(res.message)
        toast.error(res.message)
      }
    } catch {
      setError("Failed to update profile name. Please try again.")
      toast.error("Failed to update profile name")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(val) => !isLoading && setOpen(val)}>
      {trigger && <DialogTrigger render={trigger} />}

      <DialogContent className="sm:max-w-md rounded-3xl p-6 border-border shadow-2xl bg-card">
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader className="space-y-1 text-left">
            <DialogTitle className="font-heading text-2xl font-bold tracking-tight text-foreground">
              Edit profile name<span className="text-joy-coral">.</span>
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Update how your name appears on cards and shared boards.
            </DialogDescription>
          </DialogHeader>

          {/* Live Avatar Preview */}
          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-muted/50 border border-border/70">
            <Avatar className="h-12 w-12 rounded-full border border-border shrink-0">
              <AvatarImage src={userImage} alt={name || "User"} />
              <AvatarFallback className="bg-joy-coral text-joy-white font-heading font-bold text-sm rounded-full">
                {previewInitials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-sm font-bold text-foreground truncate">
                {name.trim() || "Your Name"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {userEmail}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name" className="text-sm font-semibold">
                Display name
              </Label>
              <Input
                id="profile-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (error) setError("")
                }}
                placeholder="Enter your full name"
                disabled={isLoading}
                maxLength={50}
                className={`rounded-xl text-sm bg-background h-11 ${
                  error ? "border-destructive focus-visible:ring-destructive" : ""
                }`}
                autoFocus
              />
              {error ? (
                <p className="text-xs text-destructive font-medium">{error}</p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Between 2 and 50 characters.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="profile-email"
                  className="text-sm font-semibold text-muted-foreground"
                >
                  Email address
                </Label>
                <span className="inline-flex items-center gap-1 text-2xs text-muted-foreground">
                  <Lock className="w-3 h-3" /> Read-only
                </span>
              </div>
              <Input
                id="profile-email"
                value={userEmail}
                disabled
                className="rounded-xl text-sm bg-muted/50 text-muted-foreground cursor-not-allowed h-11"
              />
            </div>
          </div>

          <DialogFooter className="flex flex-row items-center justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => setOpen(false)}
              className="rounded-full text-sm font-semibold h-10 px-5 cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                isLoading || !name.trim() || name.trim() === initialName
              }
              className="rounded-full text-sm font-semibold h-10 px-6 gap-2 bg-joy-coral hover:bg-joy-coral-hover text-joy-white cursor-pointer"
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
