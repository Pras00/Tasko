"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  addProjectMember,
  removeProjectMember,
} from "@/actions/member-actions"
import { toast } from "sonner"
import { Users, UserPlus, Trash2, Loader2 } from "lucide-react"
import type {
  AssignableProjectRole,
  ProjectMemberWithUser,
  ProjectRole,
} from "@/types"
import { PROJECT_ROLES } from "@/lib/constants"
import { getInitials } from "@/lib/utils"
import { CustomSelect } from "@/components/shared/custom-select"

interface ManageMembersDialogProps {
  projectId: string
  members: ProjectMemberWithUser[]
  currentUserRole: ProjectRole
  ownerId: string
  trigger?: React.ReactElement
}

const INVITE_ROLE_OPTIONS: ReadonlyArray<{
  value: AssignableProjectRole
  label: string
  dotClass: string
}> = [
  { value: "MEMBER", label: "Member", dotClass: "bg-joy-emerald" },
  { value: "ADMIN", label: "Admin", dotClass: "bg-joy-cobalt" },
]

export function ManageMembersDialog({
  projectId,
  members,
  currentUserRole,
  ownerId,
  trigger,
}: ManageMembersDialogProps) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [email, setEmail] = React.useState("")
  const [role, setRole] = React.useState<AssignableProjectRole>("MEMBER")
  const [isAdding, setIsAdding] = React.useState(false)
  const [removingId, setRemovingId] = React.useState<string | null>(null)

  const canManage = currentUserRole === "OWNER" || currentUserRole === "ADMIN"

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    try {
      setIsAdding(true)
      const res = await addProjectMember(projectId, {
        email: email.trim(),
        role,
      })

      if (res.success) {
        toast.success(res.message)
        setEmail("")
        router.refresh()
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("An error occurred while adding member")
    } finally {
      setIsAdding(false)
    }
  }

  const handleRemoveMember = async (userId: string) => {
    try {
      setRemovingId(userId)
      const res = await removeProjectMember(projectId, userId)

      if (res.success) {
        toast.success(res.message)
        router.refresh()
      } else {
        toast.error(res.message)
      }
    } catch {
      toast.error("Failed to remove member")
    } finally {
      setRemovingId(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          trigger ?? (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 rounded-full h-9 px-3.5 text-xs font-semibold border-border cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Members ({members.length})</span>
            </Button>
          )
        }
      />
      <DialogContent className="sm:max-w-lg rounded-3xl p-6 overflow-visible">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-bold tracking-tight">
            Project members<span className="text-joy-coral">.</span>
          </DialogTitle>
          <DialogDescription className="text-sm">
            Invite teammates by email and manage who has access to this board.
          </DialogDescription>
        </DialogHeader>

        {canManage && (
          <form
            onSubmit={handleAddMember}
            className="mt-3 p-4 rounded-2xl border border-border bg-muted/45 space-y-3"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <UserPlus className="w-4 h-4 text-joy-coral" />
              <span>Invite a teammate</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                type="email"
                placeholder="teammate@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="rounded-xl h-10 text-sm flex-1 bg-background"
              />
              <CustomSelect
                value={role}
                onChange={setRole}
                options={INVITE_ROLE_OPTIONS}
                ariaLabel="Member role"
                className="sm:w-32 shrink-0"
              />
              <Button
                type="submit"
                disabled={isAdding}
                className="rounded-full h-10 px-5 bg-joy-coral hover:bg-joy-coral-hover text-joy-white text-sm font-semibold shrink-0 cursor-pointer"
              >
                {isAdding ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Invite"
                )}
              </Button>
            </div>
          </form>
        )}

        <div className="mt-4 space-y-2.5 max-h-72 overflow-y-auto pr-1">
          {members.map((member) => {
            const roleMeta = PROJECT_ROLES.find((r) => r.id === member.role)
            const isOwner = member.userId === ownerId
            const canRemoveTarget =
              !isOwner &&
              (currentUserRole === "OWNER" ||
                (currentUserRole === "ADMIN" && member.role === "MEMBER"))
            const initials = getInitials(member.user.name, "U")

            return (
              <div
                key={member.id}
                className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-border/70 bg-card hover:bg-accent/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar className="h-9 w-9 rounded-full ring-1 ring-border shrink-0">
                    <AvatarImage src={member.user.image || ""} />
                    <AvatarFallback className="bg-joy-coral/15 text-joy-coral font-heading font-bold text-xs rounded-full">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {member.user.name || "Member"}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {member.user.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${roleMeta?.badgeClass}`}
                  >
                    {roleMeta?.label ?? member.role}
                  </span>

                  {canRemoveTarget && (
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={removingId === member.userId}
                      onClick={() => handleRemoveMember(member.userId)}
                      className="h-8 w-8 rounded-full text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                      title="Remove member"
                      aria-label="Remove member"
                    >
                      {removingId === member.userId ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
