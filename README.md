# Tasko — Modern Kanban Project Management Platform

<p align="center">
  <img src="public/icon.svg" alt="Tasko Logo" width="80" height="80" />
</p>

<p align="center">
  A fast, intuitive, and modern full-stack project management platform powered by <strong>Next.js 16</strong>, <strong>React 19</strong>, <strong>Prisma</strong>, <strong>Tailwind CSS v4</strong>, and <strong>@hello-pangea/dnd</strong>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.3.4-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2-blue?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwind-css" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Prisma-6.19-1b222d?logo=prisma" alt="Prisma" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Auth.js-v5_Beta-purple?logo=auth0" alt="Auth.js" />
</p>

---

## 🌟 Key Features

- **📋 Fluid Drag & Drop Kanban Board**:
  - 4 status workflows: `To Do`, `In Progress`, `In Review`, and `Done`.
  - Seamless reordering within columns and movement across columns with optimistic UI updates.
  - Haptic touch feedback (`navigator.vibrate`) and physical card lift animation when dragging.
  - Fallback 1-click "Move to..." quick status dropdown for maximum accessibility.

- **🚀 Projects & Workspaces**:
  - Create, manage, and monitor multiple active projects.
  - Real-time project progress calculation and visual completion meter.
  - Search tasks by title and filter by priority or assigned team member.

- **👥 Team Collaboration & Roles**:
  - Role-based access control (`OWNER`, `ADMIN`, `MEMBER`).
  - Add and manage project team members with email lookup.
  - Task assignments with member initials and avatar indicators.

- **🎯 Task Lifecycle Management**:
  - Priority levels: `Low`, `Medium`, `High`, and `Urgent` with color-coded badges.
  - Deadlines with real-time status indicators (`Overdue` / `Due Soon` / `Normal`).
  - Rich task descriptions, creation date, and assignee tracking.

- **🔐 Robust Authentication (NextAuth / Auth.js v5)**:
  - Secure Email & Password login with `bcryptjs` hashing.
  - Google OAuth one-click authentication.
  - Automatic account linking enabled for convenience.

- **🌓 Theming & Responsive Design**:
  - Built-in Dark and Light mode powered by `next-themes`.
  - Custom geometric Tasko logo with morphing sun ☀️ / moon 🌙 indicator.
  - Fully responsive layout with desktop sidebar, mobile sliding drawer, and touch-optimized controls.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack, Server Actions)
- **Frontend**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/), [tw-animate-css](https://www.npmjs.com/package/tw-animate-css)
- **UI Primitives & Icons**: [Base UI](https://base-ui.com/) / [Radix Primitives](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/)
- **Drag & Drop**: [@hello-pangea/dnd](https://github.com/hello-pangea/dnd)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Database & ORM**: [PostgreSQL](https://www.postgresql.org/) ([Supabase](https://supabase.com/)) + [Prisma ORM](https://www.prisma.io/)
- **Authentication**: [NextAuth.js v5 (Auth.js Beta)](https://authjs.dev/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

---

## 🚀 Getting Started

Follow these steps to set up and run Tasko locally on your machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.18 or later recommended)
- [npm](https://www.npmjs.com/), [pnpm](https://pnpm.io/), or [yarn](https://yarnpkg.com/)
- A PostgreSQL database (e.g., [Supabase](https://supabase.com/), [Neon](https://neon.tech/), or local PostgreSQL)

### 1. Clone the Repository

```bash
git clone https://github.com/Pras00/Tasko.git
cd Tasko
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Duplicate the `.env.example` file and create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Open `.env` and fill in the required variables:

```env
# 1. DATABASE (Supabase / PostgreSQL)
# Transaction Pooler connection string (port 6543)
DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection string for Prisma migrations (port 5432)
DIRECT_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

# 2. NEXTAUTH / AUTH.JS
# Generate a secret: npx auth secret (or openssl rand -base64 32)
AUTH_SECRET="your-super-secret-auth-key-min-32-chars-long"
NEXTAUTH_URL="http://localhost:3000"

# 3. GOOGLE OAUTH (Optional)
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
```

### 4. Push Database Schema & Seed Data

Push the Prisma schema to your PostgreSQL database:

```bash
npm run db:push
```

*(Optional)* Seed the database with sample demo users, projects, and Kanban cards:

```bash
npm run db:seed
```

> **Default Demo Accounts (from seed):**
> - **Email**: `demo@tasko.dev` | **Password**: `password123`
> - **Email**: `alex@tasko.dev` | **Password**: `password123`
> - **Email**: `sarah@tasko.dev` | **Password**: `password123`

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Generates Prisma client and creates an optimized production build |
| `npm run start` | Runs the compiled Next.js production server |
| `npm run lint` | Runs ESLint to check for code quality and syntax errors |
| `npm run db:push` | Synchronizes the Prisma schema with the database without migrations |
| `npm run db:seed` | Populates the database with initial mock users and tasks |
| `npm run db:studio` | Launches Prisma Studio GUI at `http://localhost:5555` |

---

## 📂 Project Structure

```text
Tasko-v2/
├── prisma/
│   ├── schema.prisma       # Database schema & models
│   └── seed.ts             # Initial mock data seeder
├── public/                 # Static assets (Favicons, SVG icons)
├── src/
│   ├── actions/            # Server actions (task, project, member mutations)
│   ├── app/                # Next.js App Router
│   │   ├── (auth)/         # Auth routes (login, register)
│   │   ├── (dashboard)/    # Dashboard & project board routes
│   │   ├── api/            # API endpoints (Auth.js route handler)
│   │   ├── globals.css     # Global styles & Tailwind CSS v4 layers
│   │   └── layout.tsx      # Root application layout & ThemeProvider
│   ├── components/
│   │   ├── kanban/         # KanbanBoard, TaskCard, TaskDialogs
│   │   ├── layout/         # Header, Sidebar, DashboardShell, UserNav
│   │   ├── project/        # ProjectDetailView, MemberDialogs
│   │   ├── ui/             # Reusable UI primitives (Button, Dialog, Badge, etc.)
│   │   └── logo.tsx        # Tasko branded logo & animated aperture
│   ├── hooks/              # Custom React hooks (useMounted, etc.)
│   └── lib/                # Shared utilities, Prisma client, Auth config
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies and npm scripts
└── README.md               # Project documentation
```

---

## 🌐 Deployment (Vercel)

1. Push your repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. In Vercel's **Environment Variables** settings, add:
   - `DATABASE_URL`
   - `DIRECT_URL`
   - `AUTH_SECRET`
   - `NEXTAUTH_URL` (your production URL or leave default for Vercel)
   - `AUTH_GOOGLE_ID` & `AUTH_GOOGLE_SECRET` (if using Google Login)
4. Deploy! The build script will automatically run `prisma generate && next build`.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

