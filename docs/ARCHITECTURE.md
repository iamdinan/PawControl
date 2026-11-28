# Architecture

Overview of PawFinder's current structure, rendering model, and data layer.

## Directory Structure

- `app/` — Next.js App Router routes and layouts (`/`, `/posts/new`, `/posts/[id]`)
- `src/app/actions/` — Next.js Server Actions (`posts.ts`)
- `components/` — Feature components and `components/ui/` (Shadcn UI primitives)
- `src/db/` — PostgreSQL + Drizzle ORM (`index.ts`, `schema.ts`, `seed.ts`)
- `public/images/` — Local SVG pet placeholders (used until ImageKit in Milestone 3)
- `docs/` — Project documentation (`ARCHITECTURE.md`, `DESCISIONS.md`, `BUG_REPORT.md`)

## Rendering & Component Model

- **Server Components by default:** `RootLayout`, `HomePage`, `PetListWithFilters`, `NewPetPage`, `PetDetailPage`, `PetCard`, and `PetStatusBadge` are React Server Components.
- **Client leaves:** `"use client"` is isolated to interactive forms and mutation triggers (`NewPetForm`, `PetDetailView`).
- **Cache Components (`cacheComponents: true`):** Dynamic `await searchParams` in `app/page.tsx` and `await params` in `app/posts/[id]/page.tsx` run inside inner async components wrapped in `<Suspense>` so static shells stream immediately.

## Data Layer (`src/db/` & Server Actions)

- **Connection (`src/db/index.ts`):** `pg` `Pool` singleton cached on `globalThis` in development, wrapped by `drizzle(pool, { schema })`.
- **Schema (`src/db/schema.ts`):**
  - Enums: `species` (`dog` | `cat`), `post_status` (`missing` | `found`)
  - `posts`: `uuid` PK, pet details, `last_seen_location`, `last_seen_date`, `contact_info`, `image_url`, `status`, plus nullable `image_file_id` (M3) and `user_id` (M4)
  - `comments`: `uuid` PK, `post_id` FK -> `posts.id` (cascade delete), `author_name`, `content`, plus nullable `user_id` (M4)
- **Reads:** `app/page.tsx` and `app/posts/[id]/page.tsx` query PostgreSQL directly via Drizzle (`db.query.posts`).
- **Mutations (`src/app/actions/posts.ts`):** `createPost` (Zod-validated + `revalidatePath` + `redirect`), `markPostAsFound`, and `addComment` (Zod-validated + `revalidatePath`).
