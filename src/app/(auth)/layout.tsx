import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { TaskoMark } from "@/components/logo"
import { AuthShowcase } from "@/components/auth/auth-showcase"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="landing-world min-h-dvh lg:h-dvh w-full bg-joy-white md:bg-joy-cloud lg:bg-joy-white text-joy-ink grid grid-cols-1 lg:grid-cols-12 antialiased">
      {/* Left Pane: Deep Ink Interactive Visual Showcase (Desktop — left-to-right reading flow) */}
      <aside className="hidden lg:block lg:col-span-6 h-dvh">
        <AuthShowcase />
      </aside>

      {/* Right Pane: Crisp Editorial Auth Form Stage */}
      <div className="lg:col-span-6 flex flex-col justify-between min-h-dvh lg:min-h-0 lg:h-dvh lg:overflow-y-auto md:items-center lg:items-stretch md:py-8 lg:py-0">
        <div className="w-full md:max-w-md lg:max-w-none flex-1 flex flex-col justify-between bg-joy-white md:rounded-3xl md:border md:border-joy-line md:shadow-tactile-float lg:rounded-none lg:border-0 lg:shadow-none px-5 sm:px-8 lg:px-12 py-5 sm:py-6">
          {/* Top Bar: Brand Logo on Mobile/Tablet + Always-Accessible Home Link */}
          <header className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
            <Link
              href="/"
              className="inline-flex lg:hidden items-center gap-2.5 group"
            >
              <TaskoMark
                tone="ink"
                className="h-7 w-7 transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-heading text-xl font-extrabold tracking-tight text-joy-ink">
                tasko<span className="text-joy-coral">.</span>
              </span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-joy-muted hover:text-joy-ink transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
          </header>

          {/* Center Auth Form Stage */}
          <main className="w-full max-w-sm mx-auto my-auto py-5 sm:py-6">
            {children}
          </main>

          {/* Minimal Footer */}
          <footer className="shrink-0 flex items-center justify-between lg:justify-end text-2xs text-joy-soft pt-2">
            <span>&copy; {new Date().getFullYear()} Tasko</span>
            <div className="flex items-center gap-1.5 md:flex lg:hidden">
              <span className="h-1.5 w-1.5 rounded-full bg-joy-coral" />
              <span className="h-1.5 w-1.5 rounded-full bg-joy-marigold" />
              <span className="h-1.5 w-1.5 rounded-full bg-joy-cobalt" />
              <span className="h-1.5 w-1.5 rounded-full bg-joy-emerald" />
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}
