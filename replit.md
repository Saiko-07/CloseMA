# Close MA - Internship Hiring

A single-page internship hiring site for Close MA, a creative agency. Users can explore available roles, learn about the company, and submit applications directly through the site.

## Run & Operate

- `pnpm --filter @workspace/close-ma run dev` — run the frontend (via workflow)
- `pnpm run typecheck` — full typecheck across all packages
- Required env: none (frontend-only, no backend needed)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite (Tailwind v4, wouter for routing, next-themes for dark mode)
- No backend / database (applications submitted directly to Google Sheets via Apps Script)

## Where things live

- `artifacts/close-ma/src/pages/home.tsx` — main landing page (hero, roles, about, benefits, apply)
- `artifacts/close-ma/src/pages/role.tsx` — individual role detail page (`/roles/:slug`)
- `artifacts/close-ma/src/components/` — shader background, magnetic buttons, custom cursor, grain overlay, application form
- `artifacts/close-ma/src/lib/role-cache.ts` — in-memory cache for role data
- `artifacts/close-ma/src/index.css` — Tailwind v4 theme with oklch color tokens

## Architecture decisions

- Frontend-only: no API server needed. Application form POSTs directly to a Google Apps Script web app URL (no-cors mode).
- Uses wouter for client-side routing instead of Next.js file-based routing.
- ThemeProvider from next-themes defaults to dark mode.
- Shader background (ChromaFlow + Swirl) is pure CSS animation, no canvas/WebGL required.
- Loading state resolves after 300ms timeout instead of waiting for canvas rendering.

## Product

Users land on a dark, animated hero page for Close MA's internship program. They can scroll through sections: hero, roles grid, about/philosophy, studio life benefits, and an application form. Each role card links to a full detail page with responsibilities, skills, and a challenge prompt. The application form submits directly to Google Sheets.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Do NOT run `pnpm dev` at workspace root — use the workflow or `pnpm --filter @workspace/close-ma run dev`
- The application form uses `mode: "no-cors"` to POST to Google Apps Script — success is assumed if fetch doesn't throw

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
