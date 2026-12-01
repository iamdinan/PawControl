# Architecture

Overview of PawFinder's current structure, rendering model, and data layer.

## Directory Structure

- `src/app/` — Next.js App Router routes, layouts, and API route handlers (`/`, `/posts/new`, `/posts/[id]`, `/sign-in`, `/sign-up`, `/api/upload-auth`, `/api/auth/[...all]`)
- `src/actions/` — Next.js Server Actions (`posts.ts`)
- `src/components/` — Feature components (`ImageUpload`, `NewPetForm`, `NavbarAuth`, `SignInForm`, `SignUpForm`, `SignOutButton`, etc.) and `src/components/ui/` (Shadcn UI primitives)
- `src/lib/` — Shared utilities (`utils.ts`, `auth.ts`, `auth-client.ts`, `rate-limit.ts`)
- `src/db/` — PostgreSQL + Drizzle ORM (`index.ts`, `schema.ts`)
- `docs/` — Project documentation (`ARCHITECTURE.md`, `DECISIONS.md`, `BUG_REPORT.md`)

## Rendering & Component Model

- **Server Components by default:** `RootLayout`, `NavbarAuth`, `HomePage`, `PetListWithFilters`, `NewPetPage`, `PetDetailPage`, `PetCard`, `PetStatusBadge`, `SignInPage`, and `SignUpPage` are React Server Components.
- **Client leaves:** `"use client"` is isolated to interactive forms, uploaders, auth actions, and mutation triggers (`NewPetForm`, `ImageUpload`, `PetDetailView`, `SignInForm`, `SignUpForm`, `SignOutButton`).
- **Cache Components (`cacheComponents: true`):** Dynamic `await searchParams` in `src/app/page.tsx`, `await params` + `await headers()` in `src/app/posts/[id]/page.tsx`, and `await headers()` in `NavbarAuth` (`src/app/layout.tsx`) and `ProtectedNewPetForm` (`src/app/posts/new/page.tsx`) run inside async Server Components wrapped in `<Suspense>` so static shells stream immediately.

## Data Layer (`src/db/`, Media & Server Actions)

- **Connection (`src/db/index.ts`):** `pg` `Pool` singleton cached on `globalThis` in development, wrapped by `drizzle(pool, { schema })`.
- **Schema (`src/db/schema.ts`):**
  - Auth tables (Better Auth): `user`, `session`, `account`, `verification`, `rate_limit`
  - App rate limiting: `rate_limits` (`key` text PK, `count` integer, `reset_at` timestamp)
  - Enums: `species` (`dog` | `cat`), `post_status` (`missing` | `found`)
  - `posts`: `uuid` PK, pet details, `last_seen_location`, `last_seen_date`, `contact_info`, `image_url`, `image_file_id`, `status`, plus nullable `user_id` FK -> `user.id` (`onDelete: 'set null'`)
  - `comments`: `uuid` PK, `post_id` FK -> `posts.id` (cascade delete), `author_name`, `content`, plus nullable `user_id` FK -> `user.id` (`onDelete: 'set null'`)
- **Reads:** `src/app/page.tsx` and `src/app/posts/[id]/page.tsx` query PostgreSQL directly via Drizzle (`db.query.posts`).
- **Image Uploads (`src/app/api/upload-auth/route.ts` & `src/components/image-upload.tsx`):** The client requests short-lived upload credentials (`token`, `expire`, `signature`, `publicKey`) from `/api/upload-auth` and uploads directly to ImageKit (`/pawfinder`), then passes `imageUrl` and `imageFileId` into `createPost`. `ik.imagekit.io` is whitelisted in `next.config.ts` (`images.remotePatterns`).
- **Mutations (`src/actions/posts.ts`):** `createPost` (Zod-validated + `revalidatePath` + `redirect`), `markPostAsFound`, and `addComment` (Zod-validated + `revalidatePath`).
