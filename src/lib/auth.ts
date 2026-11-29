import NextAuth from "next-auth"
import { authConfig } from "@/auth.config"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import * as bcrypt from "bcryptjs"
import { loginSchema, updateNameSchema } from "@/lib/validations/auth"

// Constant-time dummy hash used when a user is not found to reduce login timing side-channels.
const DUMMY_BCRYPT_HASH =
  "$2a$12$KIXQ4eY5h5l3F0p2N8J1MeH3oF9rP7tV2wX6yZ8aB0cD2eF4gH6iK"

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
  providers: [
    ...(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
      ? [
          Google({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET,
          }),
        ]
      : []),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials)
        if (!parsed.success) {
          return null
        }

        const { email, password } = parsed.data

        const user = await prisma.user.findUnique({
          where: { email: email.toLowerCase() },
        })

        if (!user || !user.password) {
          await bcrypt.compare(password, DUMMY_BCRYPT_HASH)
          return null
        }

        const passwordsMatch = await bcrypt.compare(password, user.password)
        if (!passwordsMatch) {
          return null
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id
        token.name = user.name
        token.role = user.role ?? "USER"
      }

      if (trigger === "update" && token.id) {
        const candidateName =
          typeof session === "object" && session !== null && "name" in session
            ? session.name
            : undefined
        const parsed = updateNameSchema.safeParse({ name: candidateName })
        if (parsed.success) {
          const dbUser = await prisma.user.findUnique({
            where: { id: token.id },
            select: { name: true, role: true },
          })
          if (dbUser) {
            token.name = dbUser.name
            token.role = dbUser.role
          }
        }
      }

      return token
    },
    async session({ session, token }) {
      if (token && session.user && token.id) {
        session.user.id = token.id
        if (token.name) {
          session.user.name = token.name
        }
        session.user.role = token.role ?? "USER"
      }
      return session
    },
  },
})
