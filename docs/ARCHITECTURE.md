# Architecture

Overview of PawFinder's current structure, rendering model, and data layer.

## Directory Structure

- `app/` — Next.js App Router routes and layouts (`/`, `/posts/new`, `/posts/[id]`)
- `components/` — Feature components and `components/ui/` (Shadcn UI primitives)
- `src/db/` — PostgreSQL + Drizzle ORM (`index.ts`, `schema.ts`, `seed.ts`)
- `data/` — Mock pet data (`mock-pets.ts`, used until Milestone 2 UI integration completes)
- `public/images/` — Local SVG pet placeholders (used until ImageKit in Milestone 3)
- `docs/` — Project documentation (`ARCHITECTURE.md`, `DESCISIONS.md`, `BUG_REPORT.md`)

## Rendering & Component Model

- **Server Components by default:** `RootLayout`, `HomePage`, `NewPetPage`, `PetDetailPage`, `PetCard`, and `PetStatusBadge` are React Server Components.
- **Client leaves:** `"use client"` is isolated to interactive components (`PetsProvider`, `PetListWithFilters`, `NewPetForm`, `PetDetailView`).
- **Cache Components (`cacheComponents: true`):** Dynamic `await params` in `app/posts/[id]/page.tsx` runs inside an inner component wrapped in `<Suspense>` so the static shell streams immediately.

## Data Layer (`src/db/`)

- **Connection (`src/db/index.ts`):** `pg` `Pool` singleton cached on `globalThis` in development, wrapped by `drizzle(pool, { schema })`.
- **Schema (`src/db/schema.ts`):**
  - Enums: `species` (`dog` | `cat`), `post_status` (`missing` | `found`)
  - `posts`: `uuid` PK, pet details, `last_seen_location`, `last_seen_date`, `contact_info`, `image_url`, `status`, plus nullable `image_file_id` (M3) and `user_id` (M4)
  - `comments`: `uuid` PK, `post_id` FK -> `posts.id` (cascade delete), `author_name`, `content`, plus nullable `user_id` (M4)
- **Current UI State:** Pages currently read/update via `PetsProvider` (`mockPets` in-memory context) and will switch to Drizzle queries and Server Actions in the remaining Milestone 2 tasks.
