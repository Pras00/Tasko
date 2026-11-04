import Link from "next/link"
import { Logo } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { ArrowLeft, Layers } from "lucide-react"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-dvh lg:h-screen lg:max-h-screen w-screen overflow-y-auto lg:overflow-hidden bg-slate-100/80 dark:bg-zinc-950 p-3 sm:p-6 lg:p-6 flex items-center justify-center selection:bg-indigo-500/20 antialiased">
      {/* Master Framed Dual-Pane Card (Responsive: single-column on mobile/tablet, dual-pane on desktop) */}
      <div className="w-full max-w-md sm:max-w-lg lg:max-w-6xl min-h-[560px] lg:h-full lg:max-h-[780px] bg-card border border-border/80 rounded-2xl sm:rounded-[32px] shadow-xl lg:shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 my-auto">
        {/* Left Pane: Auth Form Stage (Seamless, zero card-in-card) */}
        <div className="relative lg:col-span-6 xl:col-span-6 h-full flex flex-col justify-between p-5 sm:p-8 lg:p-10 bg-card overflow-y-auto lg:overflow-y-hidden">
          {/* Subtle Ambient Radial Lighting for Depth (No Card Boundary) */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(99,102,241,0.06),transparent_70%)] -z-0" />

          {/* Top Bar: Brand Logo & Navigation Controls */}
          <div className="relative z-10 flex items-center justify-between w-full shrink-0">
            <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
              <Logo size="md" />
            </Link>

            <div className="flex items-center gap-1.5">
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors mr-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <ThemeToggle />
            </div>
          </div>

          {/* Center Form Stage (Compact fit to 100vh with zero scroll) */}
          <div className="relative z-10 w-full max-w-sm mx-auto my-auto py-2">
            {children}
          </div>

          {/* Bottom Legalities Footer */}
          <div className="relative z-10 shrink-0 pt-2 text-center text-[11px] text-muted-foreground/80 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span>Copyright &copy; Tasko, All Right Reserved</span>
            <span className="hidden sm:inline text-border">&bull;</span>
            <Link href="#" className="hover:underline underline-offset-4">
              Term &amp; Condition
            </Link>
            <span className="text-border">&bull;</span>
            <Link href="#" className="hover:underline underline-offset-4">
              Privacy &amp; Policy
            </Link>
          </div>
        </div>

        {/* Right Pane: Visual Hero Showcase (Tasko Indigo/Midnight Slate Theme) */}
        <div className="hidden lg:flex lg:col-span-6 xl:col-span-6 h-full p-2.5 sm:p-3">
          <div className="h-full w-full flex flex-col justify-between p-6 xl:p-9 relative overflow-hidden bg-gradient-to-br from-[#0a0f1d] via-[#0f172a] to-[#1e1b4b] text-white rounded-[24px] border border-indigo-900/40 shadow-inner">
          {/* Architectural Subtle Grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
              `,
              backgroundSize: "32px 32px",
            }}
          />

          {/* Ambient Lighting Orbs with Tasko Indigo/Violet Palette */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 w-80 h-80 bg-violet-600/15 rounded-full blur-3xl" />

          {/* Top/Center: Layered Floating Glassmorphism Cards */}
          <div className="relative my-auto py-4 w-full max-w-md mx-auto min-h-[300px] flex items-center justify-center">
            {/* Card 1: Sprint Velocity with Donut Chart (Top-Left) */}
            <div className="absolute top-0 left-0 z-20 w-52 p-3.5 rounded-2xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-white/60 shadow-xl text-slate-800 dark:text-zinc-100 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 dark:border-zinc-800 text-[11px]">
                <span className="font-semibold text-slate-900 dark:text-white">Sprint Velocity</span>
                <span className="text-[10px] font-mono text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-1.5 py-0.5 rounded font-medium">This Sprint</span>
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                {/* Micro Donut SVG */}
                <div className="relative w-11 h-11 shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-200 dark:text-zinc-800"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-indigo-500"
                      strokeDasharray="84, 100"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-slate-900 dark:text-white">84%</span>
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">24 of 28</div>
                  <div className="text-[10px] text-slate-500 dark:text-zinc-400">Tasks Completed</div>
                  <div className="flex items-center gap-1 text-[9px] text-slate-400 dark:text-zinc-500 pt-0.5 font-mono">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    <span>Done</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400 ml-1" />
                    <span>In Review</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Release Milestone (Top-Right, Layered Behind) */}
            <div className="absolute top-4 right-0 z-10 w-48 p-3.5 rounded-2xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-white/40 shadow-lg text-slate-800 dark:text-zinc-100 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="text-[11px] font-semibold text-slate-900 dark:text-white">Q4 Launch Milestone</div>
              <div className="text-[10px] text-slate-500 dark:text-zinc-400">Due Oct 28 &bull; Release v2.4</div>
              <div className="mt-2 space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-slate-500 dark:text-zinc-400">Progress</span>
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">92%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" style={{ width: "92%" }} />
                </div>
              </div>
              <div className="mt-1.5 text-[9px] font-mono text-slate-400 dark:text-zinc-500">
                2 remaining to ship
              </div>
            </div>

            {/* Card 3: Priority Triage / Allocations (Bottom-Left, Layered Forward) */}
            <div className="absolute bottom-0 left-4 z-30 w-60 p-3.5 rounded-2xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-white/70 shadow-2xl text-slate-800 dark:text-zinc-100 transform rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 dark:border-zinc-800 text-[11px]">
                <span className="font-semibold text-slate-900 dark:text-white">Priority Triage</span>
                <span className="flex items-center gap-1 text-[10px] font-mono text-indigo-600 dark:text-indigo-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live sync
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="truncate text-slate-700 dark:text-zinc-300">Database connection pooler</span>
                  <span className="font-mono font-semibold text-rose-500 shrink-0">High</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="truncate text-slate-700 dark:text-zinc-300">Tactile Kanban DND triage</span>
                  <span className="font-mono font-semibold text-indigo-500 shrink-0">Active</span>
                </div>
              </div>
              <div className="mt-2 pt-1.5 border-t border-slate-100 dark:border-zinc-800 flex justify-between items-center text-[10px]">
                <span className="text-slate-400 dark:text-zinc-500 font-mono">14 tasks in sprint</span>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">Review Board &rarr;</span>
              </div>
            </div>
          </div>

          {/* Bottom Visual Content: Badge, Heading, Subtitle & Slider Indicator */}
          <div className="relative z-10 space-y-3 shrink-0 pt-2">
            {/* Center Brand Monogram Badge */}
            <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 backdrop-blur-md border border-indigo-400/30 flex items-center justify-center shadow-lg text-indigo-300">
              <Layers className="w-5 h-5 text-indigo-400" />
            </div>

            {/* Headline & Narrative */}
            <div className="space-y-1.5">
              <h2 className="text-xl xl:text-2xl font-extrabold tracking-tight text-white leading-snug">
                A Unified Hub for High-Velocity Product Teams
              </h2>
              <p className="text-xs text-indigo-100/75 leading-relaxed max-w-md">
                Tasko empowers your team with a unified sprint command center &mdash; delivering deep clarity, tactile drag-and-drop workflows, and frictionless execution.
              </p>
            </div>

            {/* Segmented Slider Indicator Bars */}
            <div className="flex items-center gap-2 pt-1">
              <div className="h-1 rounded-full bg-white w-12 transition-all" />
              <div className="h-1 rounded-full bg-white/25 w-12" />
              <div className="h-1 rounded-full bg-white/25 w-12" />
              <div className="h-1 rounded-full bg-white/25 w-12" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}
