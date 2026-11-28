# PawFinder - Agent Instructions

## Project Goal

PawFinder is a web app for posting and finding missing cats and dogs.
I am using this project to learn Next.js (App Router) and agentic development.

## Tech Stack (Target)

- Framework: Next.js (App Router, TypeScript, Tailwind CSS)
- UI: Shadcn UI
- Future additions (DO NOT install or configure until requested in PLAN.md):
  - Database: PostgreSQL + Drizzle ORM
  - Auth: Better Auth
  - Images: ImageKit.io

## Coding Rules

- Always use the Next.js App Router (`app/` directory). Never use the Pages Router.
- Default to React Server Components. Only add `"use client"` when interactivity (hooks, event handlers) is required.
- Use Shadcn UI components before writing custom styled elements.
- Keep code simple, readable, and modular. Avoid over-engineering.

## Learning & Collaboration Rules

- Check `PLAN.md` before starting any task. Only build what is in the **Current Milestone**.
- Do not install new npm packages without asking me first.
- Keep `docs/DESCISIONS.md` updated whenever major architectural or design choices are made (only major decisions, not minor implementation details).
- Keep `docs/BUG_REPORT.md` updated whenever a bug is encountered and resolved (log the symptom, root cause, and resolution).
- Keep all markdown files in `docs/` simple, minimal, clean, organized, and on point.
- After making changes, briefly explain:
  1. Which files you created or edited.
  2. Why a component is a Server Component vs. a Client Component (when relevant).
