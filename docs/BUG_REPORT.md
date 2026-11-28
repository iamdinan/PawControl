# Bug Report Log

Tracks bugs encountered during development, their root cause, and the resolution.

---

## 1. Top-level `await params` blocking static shell in `app/posts/[id]/page.tsx`
- **Symptom:** Awaiting `params` directly in `PetDetailPage` degraded Partial Prerendering performance under `cacheComponents: true`.
- **Cause:** With Next.js 16 Cache Components enabled, awaiting dynamic `params` at the top level of a page blocks the static shell instead of streaming dynamic content.
- **Resolution:** Kept `PetDetailPage` synchronous for the static shell and moved `await params` into an inner `PetDetailContent` Server Component wrapped in `<Suspense>`.
