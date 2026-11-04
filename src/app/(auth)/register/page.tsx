import * as React from "react"
import { AuthCard } from "@/components/auth/auth-card"

export default function RegisterPage() {
  return (
    <React.Suspense
      fallback={
        <div className="p-6 text-center text-xs text-muted-foreground font-mono">
          Loading registration...
        </div>
      }
    >
      <AuthCard initialMode="register" />
    </React.Suspense>
  )
}
