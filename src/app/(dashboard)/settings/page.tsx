import { redirect } from "next/navigation"
import { LogoutButton } from "@/components/settings/logout-button"
import { ProfileEditor } from "@/components/settings/profile-editor"
import { ThemeSelector } from "@/components/settings/theme-selector"
import { auth } from "@/lib/auth"

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/login")
  }
  const user = session.user

  return (
    <div className="space-y-8 max-w-3xl pb-12">
      <div className="space-y-1.5">
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          Settings<span className="text-joy-coral">.</span>
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Update your profile, choose your preferred theme, or manage your
          session.
        </p>
      </div>

      {/* Profile Section */}
      <section className="rounded-3xl border border-border bg-card p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-heading text-lg font-bold text-foreground">
            Profile
          </h2>
          <p className="text-sm text-muted-foreground">
            How your name and avatar appear to teammates across boards.
          </p>
        </div>
        <ProfileEditor
          initialName={user.name}
          email={user.email}
          image={user.image}
        />
      </section>

      {/* Appearance Section */}
      <section className="rounded-3xl border border-border bg-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-heading text-lg font-bold text-foreground">
              Appearance
            </h2>
            <p className="text-sm text-muted-foreground">
              Choose Light, Dark, or follow your system preference.
            </p>
          </div>
          <ThemeSelector />
        </div>
      </section>

      {/* Session Section */}
      <section className="rounded-3xl border border-border bg-card p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-heading text-lg font-bold text-foreground">
            Session
          </h2>
          <p className="text-sm text-muted-foreground">
            Sign out of Tasko on this device whenever you&apos;re done.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-rose-500/20 bg-rose-500/5">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Sign out</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              You&apos;ll be returned to the sign-in screen.
            </p>
          </div>
          <LogoutButton />
        </div>
      </section>
    </div>
  )
}
