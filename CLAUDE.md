# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Next.js dev server with Turbopack
- `npm run build` — production build
- `npm start` — run production server
- `npm run lint` — ESLint via `eslint-config-next`

There is no test framework configured.

## Architecture

Next.js 15 (App Router) + React 19 + TypeScript + Tailwind v3, with Clerk for auth. Path alias `@/*` resolves from the project root.

### Auth and route protection

`middleware.ts` is the single source of truth for which routes require authentication. It uses `clerkMiddleware` and a `createRouteMatcher` allowlist of *public* routes (`/`, `/sign-in(.*)`, `/sign-up(.*)`, `/api/hello`); everything else calls `auth.protect()`. To make a new route public, add it to that matcher — do not gate routes inside individual page/route handlers as the primary mechanism.

The middleware `matcher` config skips Next internals and static assets but always runs for `/api/*`. `app/layout.tsx` wraps the tree in `<ClerkProvider>`, so client components can use `<SignedIn>`, `<SignedOut>`, `<UserButton>`, etc., and server components/route handlers use `auth()` and `currentUser()` from `@clerk/nextjs/server`.

Sign-in / sign-up pages live at `app/sign-in/[[...sign-in]]/page.tsx` and `app/sign-up/[[...sign-up]]/page.tsx` — the optional catch-all segment is required by Clerk's hosted components.

### App layout

Two distinct features coexist:

**Quote generator (public, `/`)** — `app/page.tsx` is a client component that owns the `QuoteInput` state. `lib/generateQuote.ts` is a pure function turning that input into a WhatsApp-formatted message string; `lib/buildWhatsAppUrl.ts` wraps it in a `https://wa.me/?text=…` URL. `components/QuoteForm.tsx` and `components/QuotePreview.tsx` are controlled by the page; `components/WhatsAppButton.tsx` opens the URL in a new tab. There is no backend or persistence — keep this flow purely client-side unless explicitly extending it.

**Video generator (auth-gated, `/dashboard`)** — `app/dashboard/page.tsx` is a server component that redirects to `/sign-in` when `userId` is missing (defense-in-depth on top of middleware), then renders `components/VideoGenerator.tsx`. That client UI POSTs to `/api/generate-video` with `{ prompt, duration, videoType, aspectRatio, quality }` and renders the returned `videoUrl`. `app/api/generate-video/route.ts` is currently a **mock** (sleeps 2s, returns a hardcoded sample MP4 URL) — replace this handler when wiring real generation.

**API routes** — `app/api/*/route.ts`. Public ones must be added to the middleware matcher; protected ones rely on middleware-level enforcement and additionally read `auth()` to derive `userId`.

### Environment

Copy `.env.example` to `.env.local`. Clerk keys (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`) are required for the app to boot; the post-auth redirect URLs default to `/`.
