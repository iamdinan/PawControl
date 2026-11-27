# PawFinder - Development Plan

## Current Milestone: Milestone 0 (UI Prototype)

### Milestone 0: UI-Only Prototype (In Progress)

- [ ] Create `data/mock-pets.ts` with 4 sample missing pets and comments
- [ ] Install Shadcn `card`, `badge`, and `button` components
- [ ] Build Home Page (`app/page.tsx`) with a responsive grid of pet cards
- [ ] Build Pet Detail Page (`app/posts/[id]/page.tsx`) showing details and comments

### Milestone 1: Interactive UI (No Backend Yet)

- [ ] Add a "Report Missing Pet" form page (`/posts/new`)
- [ ] Add a "Mark as Found" button (local state/mocked)
- [ ] Add species/status filter buttons on the home page

### Milestone 2: Database (PostgreSQL + Drizzle)

- [ ] Set up PostgreSQL and Drizzle ORM
- [ ] Replace `mock-pets.ts` with real database queries and Server Actions

### Milestone 3: Image Uploads (ImageKit)

- [ ] Connect ImageKit.io for real pet photo uploads

### Milestone 4: Authentication (Better Auth)

- [ ] Add Sign Up / Sign In
- [ ] Require an account to post or comment
- [ ] Restrict "Mark as Found" to the post owner
