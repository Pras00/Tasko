import * as React from "react"
import { AuthCard } from "@/components/auth/auth-card"

export default function LoginPage() {
  return (
    <React.Suspense
      fallback={
        <div className="p-6 text-center text-xs text-muted-foreground font-mono">
          Loading authentication...
        </div>
      }
    >
      <AuthCard initialMode="login" />
    </React.Suspense>
  )
}
