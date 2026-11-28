# Architecture & Design Decisions

This document tracks major design and architectural choices made throughout PawFinder's development.

---

## Milestone 0: UI-Only Prototype

### 1. Local SVG Placeholders Instead of External Image URLs
- **Choice:** Store local SVG illustrations under `public/images/` (`luna.svg`, `max.svg`, `mochi.svg`, `charlie.svg`) rather than linking to external URLs (e.g., Unsplash).
- **Why:** Keeps the prototype working offline with zero external dependencies, avoids configuring `images.remotePatterns` in `next.config.ts` prematurely, and will be replaced cleanly in Milestone 3 (ImageKit).

### 2. Server Components by Default
- **Choice:** Keep `app/page.tsx`, `app/posts/[id]/page.tsx`, `components/pet-card.tsx`, and `components/pet-status-badge.tsx` as React Server Components without `"use client"`.
- **Why:** Milestone 0 is read-only and uses Next.js `<Link>` for navigation, so no client-side state or event handlers are needed yet.

### 3. Shared `PetStatusBadge` Component
- **Choice:** Extract status badge rendering (`missing` vs. `found`) into `components/pet-status-badge.tsx`.
- **Why:** Prevents duplicating badge variant/color logic between the home page cards and the pet detail page.

### 4. `@base-ui/react` `Button` `render` Prop for Links
- **Choice:** Use `<Button nativeButton={false} render={<Link href="..." />} />` instead of nesting `<Link>` inside `<Button>` or vice versa.
- **Why:** The installed Shadcn `base-nova` preset wraps `@base-ui/react/button`. Using `render` with `nativeButton={false}` renders a valid `<a>` element with button styling and avoids invalid nested interactive HTML (`<a><button>`).

### 5. Pre-rendered Dynamic Routes (`generateStaticParams`)
- **Choice:** Export `generateStaticParams()` in `app/posts/[id]/page.tsx` returning all mock pet IDs.
- **Why:** Allows Next.js (with `cacheComponents: true`) to statically prerender the mock pet detail pages at build time. This will be revisited when moving to dynamic database queries in Milestone 2.
