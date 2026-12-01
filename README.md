# PawFinder

A community web app for posting and finding missing cats and dogs.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **UI:** Tailwind CSS + Shadcn UI (`@base-ui/react`, `lucide-react`)
- **Database:** PostgreSQL + Drizzle ORM + Zod
- **Auth:** Better Auth (email & password + database-backed rate limiting)
- **Images:** ImageKit.io (`@imagekit/next`)

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` in the project root with the required environment variables:

   ```env
   DATABASE_URL="postgresql://..."
   BETTER_AUTH_SECRET="your-secret"
   BETTER_AUTH_URL="http://localhost:3000"
   NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY="your-imagekit-public-key"
   IMAGEKIT_PRIVATE_KEY="your-imagekit-private-key"
   ```

3. Push the Drizzle schema to PostgreSQL:

   ```bash
   npx drizzle-kit push
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint

## Docs

- `PLAN.md` — Milestone roadmap and tasks
- `docs/ARCHITECTURE.md` — Project structure, rendering model, and data layer
- `docs/DECISIONS.md` — Major architectural and design choices
- `docs/BUG_REPORT.md` — Resolved bugs and root causes
