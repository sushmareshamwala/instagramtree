# InstagramTree

A Next.js boilerplate with frontend and backend capabilities.

## Features

- Next.js 15 with App Router
- TypeScript
- Tailwind CSS
- Clerk Authentication
- API Routes for backend functionality
- Protected routes with middleware
- Modern project structure

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Add your Clerk API keys to `.env.local`:
   - Go to [https://dashboard.clerk.com](https://dashboard.clerk.com)
   - Create a new application or select an existing one
   - Copy the API keys and add them to `.env.local`:
     ```
     NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
     CLERK_SECRET_KEY=your_secret_key
     ```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
instagramtree/
├── app/                    # App directory (frontend pages)
│   ├── api/               # API routes (backend)
│   │   ├── hello/         # Example API endpoint
│   │   └── user/          # Protected user endpoint
│   ├── dashboard/         # Protected dashboard page
│   ├── sign-in/           # Sign in page
│   ├── sign-up/           # Sign up page
│   ├── layout.tsx         # Root layout with ClerkProvider
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable React components
├── lib/                   # Utility functions and helpers
├── middleware.ts          # Clerk middleware for route protection
├── public/               # Static assets
└── .env.local            # Environment variables
```

## API Routes

API routes are located in `app/api/`:

- `GET /api/hello` - Public: Returns a hello message
- `POST /api/hello` - Public: Accepts and returns data
- `GET /api/user` - Protected: Returns current user information

## Authentication

This project uses Clerk for authentication:

- Sign in/up pages at `/sign-in` and `/sign-up`
- Protected routes automatically redirect unauthenticated users
- Dashboard at `/dashboard` (requires authentication)
- User information accessible via `auth()` and `currentUser()` server-side
- Client components can use `<SignedIn>`, `<SignedOut>`, `<UserButton>`, etc.

## Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs)
