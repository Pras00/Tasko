"use client"

import * as React from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { signIn } from "next-auth/react"
import { toast } from "sonner"
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react"
import { registerUser } from "@/actions/auth-actions"
import { sanitizeCallbackUrl } from "@/lib/utils"

const DEMO_LOGIN_ENABLED =
  process.env.NEXT_PUBLIC_ENABLE_DEMO_LOGIN === "true" ||
  process.env.NODE_ENV !== "production"

interface AuthCardProps {
  initialMode?: "login" | "register"
}

export function AuthCard({ initialMode = "login" }: AuthCardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const callbackUrl = sanitizeCallbackUrl(searchParams.get("callbackUrl"))

  const isRegisterPath = pathname.includes("/register")
  const [userMode, setUserMode] = React.useState<"login" | "register" | null>(
    null
  )
  const mode =
    userMode ??
    (initialMode === "register" || isRegisterPath ? "register" : "login")

  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = React.useState(false)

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
    setIsGoogleLoading(true)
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
          toast.error(
            "Invalid credentials. Please verify your email and password."
          )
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
      if (!name.trim() || !email.trim() || !password) {
        toast.error("Please fill in all required fields")
        return
      }

      if (password.length < 8) {
        toast.error("Password must be at least 8 characters long")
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

  const isLogin = mode === "login"

  return (
    <div className="w-full space-y-5">
      {/* Expressive Editorial Heading */}
      <div className="space-y-1.5">
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-joy-ink leading-tight">
          {isLogin ? "Welcome back" : "Start your free board"}
          <span className="text-joy-coral">.</span>
        </h1>
        <p className="text-xs sm:text-sm text-joy-muted leading-relaxed">
          {isLogin
            ? "Pick up right where your team left off."
            : "Create your workspace in thirty seconds."}
        </p>
      </div>

      {/* Main Email & Password Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {!isLogin && (
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="block text-xs font-semibold text-joy-ink"
            >
              Full name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-joy-soft absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-joy-line bg-joy-white text-sm text-joy-ink placeholder:text-joy-soft/75 focus:outline-none focus:border-joy-coral focus:ring-2 focus:ring-joy-coral/20 transition-all"
              />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-joy-ink"
          >
            Email address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-joy-soft absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="email@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-joy-line bg-joy-white text-sm text-joy-ink placeholder:text-joy-soft/75 focus:outline-none focus:border-joy-coral focus:ring-2 focus:ring-joy-coral/20 transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-joy-ink"
            >
              Password
            </label>
            {!isLogin && (
              <span className="text-2xs font-medium text-joy-soft">
                Min. 8 characters
              </span>
            )}
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-joy-soft absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder={isLogin ? "Enter your password" : "Create a password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={isLogin ? undefined : 8}
              maxLength={72}
              className="w-full h-11 pl-10 pr-11 rounded-xl border border-joy-line bg-joy-white text-sm text-joy-ink placeholder:text-joy-soft/75 focus:outline-none focus:border-joy-coral focus:ring-2 focus:ring-joy-coral/20 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-joy-soft hover:text-joy-ink transition-colors cursor-pointer"
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || isGoogleLoading}
          className="w-full h-11 rounded-full bg-joy-coral hover:bg-joy-coral-hover text-joy-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors active:scale-99 disabled:opacity-60 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{isLogin ? "Signing in..." : "Creating account..."}</span>
            </>
          ) : (
            <>
              <span>{isLogin ? "Sign in" : "Create free account"}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Hairline Divider */}
      <div className="relative flex items-center justify-center">
        <div className="w-full border-t border-joy-line" />
        <span className="absolute bg-joy-white px-3 text-2xs font-medium text-joy-soft">
          or continue with
        </span>
      </div>

      {/* Full-Width Google OAuth Button */}
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={isLoading || isGoogleLoading}
        className="w-full h-11 rounded-full border border-joy-line bg-joy-white hover:bg-joy-cloud hover:border-joy-ink/25 text-joy-ink text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors active:scale-99 disabled:opacity-60 cursor-pointer"
      >
        {isGoogleLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-joy-muted" />
        ) : (
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
        )}
        <span>Continue with Google</span>
      </button>

      {/* Mode Switch + Instant Demo Helper */}
      <div className="space-y-2 text-center pt-1">
        <p className="text-xs text-joy-muted">
          {isLogin ? "New to Tasko?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => switchMode(isLogin ? "register" : "login")}
            className="font-semibold text-joy-ink hover:text-joy-coral underline underline-offset-4 transition-colors cursor-pointer"
          >
            {isLogin ? "Create free account" : "Sign in"}
          </button>
        </p>

        {isLogin && DEMO_LOGIN_ENABLED && (
          <p className="text-2xs text-joy-soft">
            Just exploring?{" "}
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="font-semibold text-joy-muted hover:text-joy-coral underline underline-offset-2 transition-colors cursor-pointer"
            >
              1-click fill demo account
            </button>
          </p>
        )}
      </div>
    </div>
  )
}
