# Tasko — Joyful Project & Kanban Workspaces

<p align="center">
  <img src="src/app/icon.svg" alt="Tasko Logo" width="72" height="72" />
</p>

<p align="center">
  A bright, focused full-stack Kanban workspace and 5-act scrollytelling web app built with <strong>Next.js 16</strong>, <strong>React 19</strong>, <strong>Prisma</strong>, <strong>PostgreSQL</strong>, <strong>Tailwind CSS v4</strong>, and <strong>Auth.js v5</strong>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.3.4-111114?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19.2-2E5BFF?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwind-css" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Prisma-6.19-111114?logo=prisma" alt="Prisma 6" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Auth.js-v5-FF4D2E" alt="Auth.js v5" />
</p>

---

## Key Features

### Interactive 5-Act Scrollytelling Landing Page (`/`)
- **Zero-dependency 60fps scroll engine**: Single passive scroll listener + batched read/write `requestAnimationFrame` loop writing CSS custom properties directly to stage nodes (`0%` idle CPU, zero React `setState` per frame, full `prefers-reduced-motion` equivalence).
- **Act 1 — Hero Card Fan Explosion**: Staggered `Bricolage Grotesque` headline splits horizontally while 4 interactive color cards fan out in 3D perspective.
- **Act 2 — 3D Unfold & Scroll-Driven FLIP Board**: Scroll-driven deterministic beats glide cards across stages via Web Animations API parabolic FLIP arcs (with clean upward rollback), plus a real **60fps Pointer Events floating drag overlay** with velocity tilt and mobile pill drop targets.
- **Act 3 — Physical Card Stack Peel**: Scroll-stepped deck (`Workspaces → Team Roles → One Clear Owner → Automatic Activity Trail`) with a single next-card teaser and synced clickable chapter index.
- **Act 4 — Dark Circle Focus Portal**: Expanding circular iris reveal (`#0F0F16`) with automatic navbar polarity inversion, kinetic background marquee, and an interactive **Morning Focus Queue**.
- **Auth-Aware Navbar & CTAs**: Automatically switches between `Log in` / `Start free` and `Open board` + `UserNav` account dropdown when signed in.

### Core Workspace Application
- **Friendly Dashboard & 1-Click Starter Onboarding (`/dashboard`)**:
  - Clean workspace overview with progress breakdown across all four stages and an **Up Next** deadline focus queue (`1-click` completion).
  - First-time users with zero projects can spin up a pre-populated **Weekly Personal Board**, **Product Launch Plan**, or **Client Delivery Hub** in one click, or create a blank board.
- **Projects & Interactive Kanban Boards (`/projects`, `/projects/[id]`)**:
  - 4 clear stages: `To Do`, `Doing`, `Reviewing`, and `Done` with drag-and-drop reordering (`@hello-pangea/dnd`), plus a quick `Move to` menu.
  - Create, edit, and delete boards; filter tasks by search query, priority (`Low`, `Medium`, `High`, `Urgent`), or assignee.
  - Custom branded **Select** (`CustomSelect`) and **Date Picker** (`CustomDatePicker` with `Today`, `Tomorrow`, `+3 days`, `Next week` shortcuts) replacing all native browser pickers.
  - **Quick Command Palette (`Ctrl+K` / `/`)**: Jump directly to any page or project board from anywhere in the workspace.
- **Team Collaboration & Roles**:
  - Project-level role permissions (`OWNER`, `ADMIN`, `MEMBER`).
  - Invite existing Tasko users by email, remove members, or **Leave Project** cleanly as a non-owner member.
- **Authentication & Settings (`/login`, `/register`, `/settings`)**:
  - Full-bleed editorial split-screen auth with **Email + Password** (`bcryptjs`) and **Continue with Google** (Auth.js v5 + Prisma Adapter).
  - User profile name editor, active session sign-out, and a **1-click animated Sun / Moon theme toggle** (defaulting to Light Mode, with smooth Light ↔ Dark transitions).

### Security & Reliability
- Centralized authorization guards (`requireUser`, `requireProjectAccess`, `requireTaskAccess`) in `src/lib/authz.ts`.
- Strict task deletion rules (Owner, Admin, or task creator only).
- Constant-time dummy `bcrypt` check on unknown emails, anti user-enumeration errors, and callback URL sanitization.
- In-memory sliding-window rate limiting on registration and member invitations (`src/lib/rate-limit.ts`).
- Production safeguard blocking accidental `prisma db seed` execution unless `ALLOW_PROD_SEED="true"`.

---

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack, Server Actions)
- **Language & UI**: [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/), [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography**: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), [DM Sans](https://fonts.google.com/specimen/DM+Sans), [Inter](https://fonts.google.com/specimen/Inter), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- **Components & Icons**: [Base UI](https://base-ui.com/), [Lucide React](https://lucide.dev/), custom zero-dependency scrollytelling & drag primitives
- **Kanban DnD**: [@hello-pangea/dnd](https://github.com/hello-pangea/dnd)
- **Database & ORM**: [PostgreSQL](https://www.postgresql.org/) ([Neon Serverless](https://neon.tech/) / Supabase) + [Prisma ORM 6](https://www.prisma.io/)
- **Authentication & Validation**: [Auth.js / NextAuth v5](https://authjs.dev/), [Zod v4](https://zod.dev/), `bcryptjs`
- **Notifications & Theme**: [Sonner](https://sonner.emilkowal.ski/), [next-themes](https://github.com/pacocoursey/next-themes)

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v20 or later
- A PostgreSQL database ([Neon](https://neon.tech/), [Supabase](https://supabase.com/), or local PostgreSQL)

### 1. Clone & Install

```bash
git clone https://github.com/Pras00/Tasko.git
cd Tasko
npm install
```

### 2. Configure Environment Variables

Copy the template file and fill in your local credentials:

```bash
cp .env.example .env
```

```env
# 1. Database (PostgreSQL / Neon Serverless)
DATABASE_URL="postgresql://USER:PASSWORD@HOST-pooler.REGION.aws.neon.tech/DB_NAME?sslmode=require"
DIRECT_URL="postgresql://USER:PASSWORD@HOST.REGION.aws.neon.tech/DB_NAME?sslmode=require"

# 2. Authentication (Auth.js / NextAuth v5)
# Generate a cryptographic 32-byte secret: npx auth secret  OR  openssl rand -base64 32
AUTH_SECRET="replace-with-32-byte-random-base64-secret"
AUTH_URL="http://localhost:3000"
# AUTH_TRUST_HOST="true"

# 3. Google OAuth (Optional)
# Authorized redirect URI: http://localhost:3000/api/auth/callback/google
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""

# 4. Feature Flags & Operational Safeguards (Optional)
NEXT_PUBLIC_ENABLE_DEMO_LOGIN="false"
# ALLOW_PROD_SEED="false"
```

### 3. Push Schema & Optional Seed Data

```bash
npm run db:push
```

*(Optional)* Seed sample users, projects, and tasks for local testing:

```bash
npm run db:seed
```

> **Seeded Demo Accounts:** `demo@tasko.dev`, `sarah@tasko.dev`, `alex@tasko.dev`, `maya@tasko.dev` (password: `password123`).

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Next.js development server with Turbopack |
| `npm run build` | Generates Prisma client and builds production bundle |
| `npm run start` | Runs the production Next.js server |
| `npm run lint` | Runs ESLint across the codebase |
| `npm run db:push` | Pushes `prisma/schema.prisma` to PostgreSQL |
| `npm run db:seed` | Seeds realistic sample users, projects, and tasks |
| `npm run db:studio` | Opens Prisma Studio |

---

## Project Structure

```text
Tasko-v2/
├── prisma/
│   ├── schema.prisma             # PostgreSQL models & enums
│   └── seed.ts                   # Idempotent dev seed with production guard
├── src/
│   ├── actions/                  # Server Actions (auth, dashboard, projects, members, tasks)
│   ├── app/
│   │   ├── (auth)/               # Split-screen /login and /register pages
│   │   ├── (dashboard)/          # Protected /dashboard, /projects, /projects/[id], /settings
│   │   ├── api/auth/[...nextauth]/ # Auth.js v5 route handler
│   │   ├── icon.svg              # Vector brand mark & app icons
│   │   ├── globals.css           # Tailwind v4 tokens, typography & scroll keyframes
│   │   ├── layout.tsx            # Root layout, fonts, ThemeProvider, Toaster
│   │   └── page.tsx              # Public 5-act scrollytelling landing page
│   ├── components/
│   │   ├── auth/                 # AuthCard, AuthShowcase
│   │   ├── dashboard/            # StarterTemplates, FocusTaskQueue
│   │   ├── kanban/               # KanbanBoard, TaskCard, CreateTaskDialog, EditTaskDialog
│   │   ├── landing/              # LandingNav, act-hero, act-board, act-teams, act-deadlines, act-close
│   │   ├── layout/               # DashboardShell, Sidebar, CommandSearch, UserNav
│   │   ├── projects/             # ProjectDetailView, Create/EditProjectDialog, ManageMembersDialog
│   │   ├── settings/             # ProfileEditor, EditProfileDialog, ThemeSelector, LogoutButton
│   │   ├── shared/               # CustomSelect, CustomDatePicker, ConfirmDialog
│   │   ├── ui/                   # Base UI primitives (Button, Dialog, Avatar, DropdownMenu, Sonner)
│   │   └── logo.tsx              # TaskoMark SVG + Logo lockup
│   ├── hooks/                    # useStage, useReducedMotion, useMounted
│   ├── lib/
│   │   ├── scroll/               # Zero-re-render scroll engine & math helpers
│   │   ├── validations/          # Zod schemas (auth, project, member, task)
│   │   ├── auth.ts               # Auth.js v5 configuration
│   │   ├── authz.ts              # Centralized project & task authorization helpers
│   │   ├── constants.ts          # Status, priority, and role visual metadata
│   │   ├── prisma.ts             # Singleton Prisma client
│   │   ├── rate-limit.ts         # Sliding-window Server Action rate limiter
│   │   └── utils.ts              # Shared utilities
│   ├── types/                    # Shared domain & NextAuth module augmentations
│   └── auth.config.ts            # Edge-compatible route protection middleware config
├── .env.example                  # Standardized environment variables template
└── package.json                  # Dependencies & scripts
```

---

## Deployment (Vercel)

1. Push your repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Configure **Environment Variables** in Vercel Project Settings:
   - `DATABASE_URL` & `DIRECT_URL`
   - `AUTH_SECRET` (cryptographic 32-byte string)
   - `AUTH_URL` (your production URL, e.g. `https://your-domain.vercel.app`)
   - `AUTH_GOOGLE_ID` & `AUTH_GOOGLE_SECRET` (if using Google OAuth, with matching redirect URI)
   - `NEXT_PUBLIC_ENABLE_DEMO_LOGIN="false"` (recommended for production)
4. Deploy — `npm run build` automatically runs `prisma generate && next build`.
