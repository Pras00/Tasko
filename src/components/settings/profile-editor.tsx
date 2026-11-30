"use client"

import * as React from "react"
import { useSession } from "next-auth/react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { UserPen } from "lucide-react"
import { EditProfileDialog } from "@/components/settings/edit-profile-dialog"
import { getInitials } from "@/lib/utils"

interface ProfileEditorProps {
  initialName?: string | null
  email?: string | null
  image?: string | null
}

export function ProfileEditor({
  initialName = "",
  email = "",
  image = "",
}: ProfileEditorProps) {
  const { data: session } = useSession()
  const [open, setOpen] = React.useState(false)

  const currentName = session?.user?.name || initialName || "Tasko Member"
  const userEmail = session?.user?.email || email || ""
  const userImage = session?.user?.image || image || ""
  const initials = getInitials(currentName, "TK")

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-muted/50 border border-border/70">
        <div className="flex items-center gap-4 min-w-0">
          <Avatar className="h-14 w-14 rounded-full border border-border shrink-0">
            <AvatarImage src={userImage} alt={currentName} />
            <AvatarFallback className="bg-joy-coral text-joy-white font-heading font-bold text-base rounded-full">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-0.5 min-w-0 flex-1">
            <h3 className="font-heading font-bold text-base text-foreground truncate">
              {currentName}
            </h3>
            {userEmail && (
              <p className="text-sm text-muted-foreground truncate">
                {userEmail}
              </p>
            )}
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => setOpen(true)}
          className="rounded-full text-sm font-semibold gap-2 h-10 px-4 border-border hover:border-joy-coral/40 shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <UserPen className="w-4 h-4 text-joy-coral" />
          <span>Edit name</span>
        </Button>
      </div>

      <EditProfileDialog
        open={open}
        onOpenChange={setOpen}
        currentName={currentName}
        email={userEmail}
        image={userImage}
      />
    </>
  )
}
