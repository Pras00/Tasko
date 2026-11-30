"use client"

import * as React from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  LogOut,
  Settings,
  LayoutDashboard,
  FolderKanban,
  Loader2,
  UserPen,
} from "lucide-react"
import { toast } from "sonner"
import { EditProfileDialog } from "@/components/settings/edit-profile-dialog"
import { getInitials } from "@/lib/utils"

interface UserNavProps {
  surface?: "auto" | "light" | "dark"
}

export function UserNav({ surface = "auto" }: UserNavProps = {}) {
  const { data: session } = useSession()
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = React.useState(false)
  const [editProfileOpen, setEditProfileOpen] = React.useState(false)

  const user = session?.user
  const displayName = user?.name || "Tasko Member"
  const displayEmail = user?.email || ""
  const initials = getInitials(displayName, "TK")

  const handleSignOut = async () => {
    try {
      setIsLoggingOut(true)
      await signOut({ callbackUrl: "/login" })
    } catch {
      toast.error("Failed to sign out")
      setIsLoggingOut(false)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className={`relative h-9 w-9 rounded-full p-0 ring-2 transition-all cursor-pointer ${
              surface === "dark"
                ? "ring-joy-white/30 hover:ring-joy-coral"
                : surface === "light"
                  ? "ring-joy-ink/15 hover:ring-joy-coral"
                  : "ring-border hover:ring-joy-coral/50"
            }`}
            title="Account menu"
          />
        }
      >
        <Avatar className="h-9 w-9 rounded-full">
          <AvatarImage src={user?.image || ""} alt={displayName} />
          <AvatarFallback className="bg-joy-coral text-joy-white font-heading font-bold text-xs rounded-full">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-64 rounded-2xl p-2 shadow-xl border-border bg-popover"
      >
        <DropdownMenuLabel className="p-2.5 bg-muted/60 rounded-xl mb-1">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 rounded-full shrink-0">
              <AvatarImage src={user?.image || ""} alt={displayName} />
              <AvatarFallback className="bg-joy-coral text-joy-white font-heading font-bold text-xs rounded-full">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col min-w-0 space-y-0.5">
              <span className="text-sm font-bold leading-tight text-foreground truncate">
                {displayName}
              </span>
              {displayEmail && (
                <p className="text-xs leading-tight text-muted-foreground truncate">
                  {displayEmail}
                </p>
              )}
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="my-1" />

        <DropdownMenuItem
          onClick={() => router.push("/dashboard")}
          className="cursor-pointer gap-2.5 rounded-xl text-sm font-medium py-2 px-2.5"
        >
          <LayoutDashboard className="w-4 h-4 text-joy-coral shrink-0" />
          <span>Home</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => router.push("/projects")}
          className="cursor-pointer gap-2.5 rounded-xl text-sm font-medium py-2 px-2.5"
        >
          <FolderKanban className="w-4 h-4 text-joy-cobalt shrink-0" />
          <span>Projects</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => router.push("/settings")}
          className="cursor-pointer gap-2.5 rounded-xl text-sm font-medium py-2 px-2.5"
        >
          <Settings className="w-4 h-4 text-muted-foreground shrink-0" />
          <span>Settings</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setEditProfileOpen(true)}
          className="cursor-pointer gap-2.5 rounded-xl text-sm font-medium py-2 px-2.5"
        >
          <UserPen className="w-4 h-4 text-joy-emerald shrink-0" />
          <span>Edit name</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator className="my-1" />

        <DropdownMenuItem
          onClick={handleSignOut}
          disabled={isLoggingOut}
          className="cursor-pointer gap-2.5 rounded-xl text-sm font-semibold py-2 px-2.5 text-rose-600 dark:text-rose-400 focus:bg-rose-500/10 focus:text-rose-600"
        >
          {isLoggingOut ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          ) : (
            <LogOut className="w-4 h-4 shrink-0" />
          )}
          <span>{isLoggingOut ? "Signing out..." : "Sign out"}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>

      <EditProfileDialog
        open={editProfileOpen}
        onOpenChange={setEditProfileOpen}
        currentName={user?.name || ""}
        email={displayEmail}
        image={user?.image}
      />
    </DropdownMenu>
  )
}
