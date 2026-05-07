# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Next.js dev server with Turbopack
- `npm run build` — production build
- `npm start` — run production server
- `npm run lint` — ESLint via `eslint-config-next`

There is no test framework configured.

## Architecture

Next.js 15 (App Router) + React 19 + TypeScript + Tailwind v3. Path alias `@/*` resolves from the project root. No auth, no backend, no env vars required.

The app is a single-page **WhatsApp Quote Generator** at `/`:

- `app/page.tsx` — client component that owns `QuoteInput` state.
- `lib/generateQuote.ts` — pure function turning the input into a WhatsApp-formatted message string.
- `lib/buildWhatsAppUrl.ts` — wraps the message in a `https://wa.me/?text=…` URL.
- `components/QuoteForm.tsx` and `components/QuotePreview.tsx` — controlled by the page.
- `components/WhatsAppButton.tsx` — opens the URL in a new tab.

The flow is purely client-side. Keep it that way unless explicitly extending it; don't reintroduce server routes or persistence without discussing.
