import "next-auth"
import "next-auth/jwt"
import type { SystemRole } from "@/types"

declare module "next-auth" {
  interface User {
    id?: string
    role?: SystemRole
  }

  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      role: SystemRole
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string
    role?: SystemRole
  }
}
