# Bug Report Log

Tracks bugs encountered during development, their root cause, and the resolution.

---

## 1. Top-level `await params` blocking static shell in `app/posts/[id]/page.tsx`
- **Symptom:** Awaiting `params` directly in `PetDetailPage` degraded Partial Prerendering performance under `cacheComponents: true`.
- **Cause:** With Next.js 16 Cache Components enabled, awaiting dynamic `params` at the top level of a page blocks the static shell instead of streaming dynamic content.
- **Resolution:** Kept `PetDetailPage` synchronous for the static shell and moved `await params` into an inner `PetDetailContent` Server Component wrapped in `<Suspense>`.

## 2. `new Date()` in `useState` initializer failing prerender on `/posts/new`
- **Symptom:** `next build` failed on `/posts/new` with `Next.js encountered the unstable value new Date() in a Client Component`, and moving it to `useEffect` triggered `react-hooks/set-state-in-effect`.
- **Cause:** Under `cacheComponents: true`, calling `new Date()` during initial render is flagged during prerendering, and React 19's ESLint rules disallow synchronous `setState` in `useEffect`.
- **Resolution:** Initialized `lastSeenDate` to `""` in `components/new-pet-form.tsx` so the user explicitly selects the date via the required date input.
