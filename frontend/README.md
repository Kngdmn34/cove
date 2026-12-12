# Cove — Frontend (Next.js)

Calm, collaborative task workspace built with Next.js App Router, TypeScript, and Tailwind CSS.

## Local Configuration

Copy `.env.example` to `.env.local` (already pre-populated for local development):

- `NEXT_PUBLIC_API_URL=/api/v1`
- `BACKEND_ORIGIN=http://127.0.0.1:4000`

> **Note:** Always use `127.0.0.1` rather than `localhost` on this machine.

## Scripts

- `npm run dev` — Start Next.js dev server on `http://127.0.0.1:3000`
- `npm run build` — Production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type check
