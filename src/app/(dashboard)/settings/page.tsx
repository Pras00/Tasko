import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { Label } from "@/components/ui/label"
import { LogoutButton } from "@/components/settings/logout-button"
import { ProfileEditor } from "@/components/settings/profile-editor"
import { auth } from "@/lib/auth"
import { User, Shield, Palette } from "lucide-react"

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/login")
  }
  const user = session.user

  return (
    <div className="space-y-6 max-w-3xl pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your account profile, appearance, and active session.
        </p>
      </div>

      {/* User Account Profile */}
      <Card className="rounded-xl border-border/70 bg-card/80 shadow-xs">
        <CardHeader className="pb-3 px-5 pt-5">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            <CardTitle className="text-sm font-semibold">User Profile</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Your personal details associated with your Tasko account.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <ProfileEditor
            initialName={user.name}
            email={user.email}
            image={user.image}
            role={user.role}
          />
        </CardContent>
      </Card>

      {/* Appearance Settings */}
      <Card className="rounded-xl border-border/70 bg-card/80 shadow-xs">
        <CardHeader className="pb-3 px-5 pt-5">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-primary" />
            <CardTitle className="text-sm font-semibold">Appearance</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Customize the look and feel of your Tasko experience.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-5 pb-5">
          <div className="flex items-center justify-between py-1">
            <div>
              <Label className="text-xs font-semibold">Theme Mode</Label>
              <p className="text-xs text-muted-foreground">Switch between Light, Dark, or System theme</p>
            </div>
            <ThemeToggle />
          </div>
        </CardContent>
      </Card>

      {/* Security & Session */}
      <Card className="rounded-xl border-border/70 bg-card/80 shadow-xs">
        <CardHeader className="pb-3 px-5 pt-5">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-rose-500" />
            <CardTitle className="text-sm font-semibold">Session & Security</CardTitle>
          </div>
          <CardDescription className="text-xs">
            End your current active session across this device.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-3.5 rounded-lg border border-rose-500/20 bg-rose-500/5">
            <div>
              <h4 className="text-xs font-semibold text-foreground">Sign Out</h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                You will be redirected back to the login screen.
              </p>
            </div>
            <LogoutButton />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
