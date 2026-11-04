"use client"

import * as React from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { signIn } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { Loader2, Mail, Lock, Eye, EyeOff, User, KeyRound } from "lucide-react"
import { registerUser } from "@/actions/auth-actions"

interface AuthCardProps {
  initialMode?: "login" | "register"
}

export function AuthCard({ initialMode = "login" }: AuthCardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard"

  const isRegisterPath = pathname.includes("/register")
  const [userMode, setUserMode] = React.useState<"login" | "register" | null>(null)
  const mode = userMode ?? (initialMode === "register" || isRegisterPath ? "register" : "login")

  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)

  // Reset override when browser back/forward is used
  React.useEffect(() => {
    const handlePopState = () => {
      setUserMode(null)
    }
    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [])

  const switchMode = (newMode: "login" | "register") => {
    if (newMode === mode) return
    setUserMode(newMode)
    const targetUrl = newMode === "register" ? "/register" : "/login"
    window.history.replaceState(null, "", targetUrl)
  }

  const fillDemoCredentials = () => {
    setEmail("demo@tasko.dev")
    setPassword("password123")
    toast.info("Demo credentials loaded (demo@tasko.dev)")
  }

  const handleGoogleLogin = () => {
    signIn("google", { callbackUrl })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (mode === "login") {
      if (!email || !password) {
        toast.error("Please enter both email and password")
        return
      }

      try {
        setIsLoading(true)
        const res = await signIn("credentials", {
          email: email.trim().toLowerCase(),
          password,
          redirect: false,
        })

        if (res?.error) {
          toast.error("Invalid credentials. Please verify your email and password.")
        } else {
          toast.success("Welcome back to Tasko")
          router.push(callbackUrl)
          router.refresh()
        }
      } catch {
        toast.error("An unexpected error occurred during sign in")
      } finally {
        setIsLoading(false)
      }
    } else {
      // Register Mode
      if (!name.trim() || !email.trim() || !password) {
        toast.error("Please fill in all required fields")
        return
      }

      if (password.length < 6) {
        toast.error("Password must be at least 6 characters long")
        return
      }

      try {
        setIsLoading(true)
        const formData = new FormData()
        formData.append("name", name.trim())
        formData.append("email", email.trim().toLowerCase())
        formData.append("password", password)

        const result = await registerUser(formData)

        if (result.success) {
          toast.success(result.message)
          // Automatically sign in the user
          const loginRes = await signIn("credentials", {
            email: email.trim().toLowerCase(),
            password,
            redirect: false,
          })

          if (!loginRes?.error) {
            router.push("/dashboard")
            router.refresh()
          } else {
            switchMode("login")
          }
        } else {
          toast.error(result.message)
        }
      } catch {
        toast.error("An error occurred during account creation")
      } finally {
        setIsLoading(false)
      }
    }
  }

  return (
    <motion.div
      layout
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-sm mx-auto space-y-3 sm:space-y-3.5"
    >
      {/* Heading & Subtitle */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          Welcome to Tasko
        </h1>
        <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
          Start your experience with Tasko by signing in or signing up.
        </p>
      </div>

      {/* Segmented Pill Switcher with Fluid Sliding Background (Seamless, no outer card) */}
      <div className="relative flex p-1 bg-muted/60 dark:bg-muted/30 border border-border/70 rounded-2xl max-w-[280px] mx-auto w-full shadow-2xs">
        <button
          type="button"
          onClick={() => switchMode("login")}
          className={`relative z-10 flex-1 py-1.5 text-center text-xs font-medium transition-colors cursor-pointer select-none ${
            mode === "login"
              ? "text-foreground font-semibold"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {mode === "login" && (
            <motion.div
              layoutId="activeAuthPill"
              className="absolute inset-0 bg-background rounded-xl shadow-2xs border border-border/70 -z-10"
              transition={{ type: "spring", stiffness: 450, damping: 35 }}
            />
          )}
          Sign In
        </button>

        <button
          type="button"
          onClick={() => switchMode("register")}
          className={`relative z-10 flex-1 py-1.5 text-center text-xs font-medium transition-colors cursor-pointer select-none ${
            mode === "register"
              ? "text-foreground font-semibold"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {mode === "register" && (
            <motion.div
              layoutId="activeAuthPill"
              className="absolute inset-0 bg-background rounded-xl shadow-2xs border border-border/70 -z-10"
              transition={{ type: "spring", stiffness: 450, damping: 35 }}
            />
          )}
          Sign Up
        </button>
      </div>

      {/* Main Form Fields */}
      <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3">
        {/* Full Name Field (Animates in only when in Register mode) */}
        <AnimatePresence initial={false}>
          {mode === "register" && (
            <motion.div
              key="fullname-field"
              initial={{ opacity: 0, height: 0, scale: 0.98 }}
              animate={{ opacity: 1, height: "auto", scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-1 pb-0.5">
                <Label
                  htmlFor="name"
                  className="text-xs font-medium text-foreground flex items-center gap-1"
                >
                  Full Name <span className="text-indigo-600 dark:text-indigo-400 font-bold">*</span>
                </Label>
                <div className="relative">
                  <User className="w-4 h-4 text-muted-foreground/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={mode === "register"}
                    className="pl-10 h-9.5 rounded-xl text-xs font-sans font-normal bg-background border-border/80 placeholder:text-muted-foreground/45 focus-visible:ring-1 focus-visible:ring-indigo-600 focus-visible:border-indigo-600 shadow-2xs transition-all"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Email Address */}
        <div className="space-y-1">
          <Label
            htmlFor="email"
            className="text-xs font-medium text-foreground flex items-center gap-1"
          >
            Email Address <span className="text-indigo-600 dark:text-indigo-400 font-bold">*</span>
          </Label>
          <div className="relative">
            <Mail className="w-4 h-4 text-muted-foreground/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="pl-10 h-9.5 rounded-xl text-xs font-sans font-normal bg-background border-border/80 placeholder:text-muted-foreground/45 focus-visible:ring-1 focus-visible:ring-indigo-600 focus-visible:border-indigo-600 shadow-2xs transition-all"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="password"
              className="text-xs font-medium text-foreground flex items-center gap-1"
            >
              Password <span className="text-indigo-600 dark:text-indigo-400 font-bold">*</span>
            </Label>
            {mode === "register" && (
              <span className="text-[10px] font-mono text-muted-foreground">min. 6 chars</span>
            )}
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-muted-foreground/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={mode === "register" ? 6 : undefined}
              className="pl-10 pr-10 h-9.5 rounded-xl text-xs font-sans font-normal bg-background border-border/80 placeholder:text-muted-foreground/45 focus-visible:ring-1 focus-visible:ring-indigo-600 focus-visible:border-indigo-600 shadow-2xs transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Submit Button (Tactile Craft: Top Highlight Bevel + Shadow + Active Press) */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-10 rounded-xl font-semibold text-xs gap-2 mt-0.5 bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs shadow-indigo-600/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] active:scale-[0.99] active:translate-y-px transition-all cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{mode === "login" ? "Signing in..." : "Creating account..."}</span>
            </>
          ) : (
            <span>{mode === "login" ? "Sign In" : "Sign Up"}</span>
          )}
        </Button>
      </form>

      {/* Hairline Divider */}
      <div className="relative flex items-center justify-center my-3">
        <div className="w-full border-t border-border/60" />
        <span className="absolute bg-card px-2.5 text-[11px] text-muted-foreground font-medium">
          Or continue with
        </span>
      </div>

      {/* Social Icons Row */}
      <div className="flex items-center justify-center gap-2.5">
        {/* Google OAuth */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-10 h-10 rounded-xl border border-border/80 bg-background hover:bg-muted/60 hover:border-border transition-all shadow-2xs active:scale-95 flex items-center justify-center cursor-pointer"
          title={mode === "login" ? "Sign in with Google" : "Sign up with Google"}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
        </button>

        {/* Demo Fast Fill Key Icon */}
        <button
          type="button"
          onClick={fillDemoCredentials}
          className="w-10 h-10 rounded-xl border border-border/80 bg-background hover:bg-muted/60 hover:border-border transition-all shadow-2xs active:scale-95 flex items-center justify-center cursor-pointer text-muted-foreground hover:text-indigo-600 dark:hover:text-indigo-400"
          title="Quick Fill Demo Account"
        >
          <KeyRound className="w-4 h-4" />
        </button>

        {/* GitHub / Workspace */}
        <button
          type="button"
          onClick={() => toast.info("Workspace SSO authentication coming soon")}
          className="w-10 h-10 rounded-xl border border-border/80 bg-background hover:bg-muted/60 hover:border-border transition-all shadow-2xs active:scale-95 flex items-center justify-center cursor-pointer text-muted-foreground hover:text-foreground"
          title="Sign in with GitHub"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
        </button>

        {/* Enterprise SSO */}
        <button
          type="button"
          onClick={() => toast.info("Enterprise SAML / SSO coming soon")}
          className="w-10 h-10 rounded-xl border border-border/80 bg-background hover:bg-muted/60 hover:border-border transition-all shadow-2xs active:scale-95 flex items-center justify-center cursor-pointer text-muted-foreground hover:text-foreground"
          title="Enterprise SSO"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
        </button>
      </div>

      {/* Helper Footer Link */}
      <div className="text-center pt-1.5">
        {mode === "login" ? (
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="text-[11px] text-muted-foreground hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
          >
            Testing out?{" "}
            <span className="font-semibold underline underline-offset-2">
              1-click fill demo account
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => switchMode("login")}
            className="text-[11px] text-muted-foreground hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
          >
            Already have an account?{" "}
            <span className="font-semibold underline underline-offset-2">Sign in</span>
          </button>
        )}
      </div>
    </motion.div>
  )
}
