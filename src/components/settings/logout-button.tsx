"use client"

import * as React from "react"
import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { LogOut, Loader2 } from "lucide-react"
import { toast } from "sonner"

export function LogoutButton() {
  const [loading, setLoading] = React.useState(false)

  const handleLogout = async () => {
    try {
      setLoading(true)
      toast.loading("Signing out...", { id: "settings-signout" })
      await signOut({ callbackUrl: "/login" })
      toast.success("Signed out cleanly", { id: "settings-signout" })
    } catch {
      toast.error("Failed to sign out", { id: "settings-signout" })
      setLoading(false)
    }
  }

  return (
    <Button
      variant="destructive"
      onClick={handleLogout}
      disabled={loading}
      className="gap-2 rounded-full h-10 px-5 text-sm font-semibold bg-destructive hover:bg-destructive/90 text-white cursor-pointer"
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <LogOut className="w-4 h-4" />
      )}
      <span>Sign out</span>
    </Button>
  )
}
