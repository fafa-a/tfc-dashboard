# TFC Gym Admin Dashboard

A modern, maintainable admin dashboard for managing gym memberships and subscriptions.

## Tech Stack

- **Framework**: TanStack Start with React 19
- **Language**: TypeScript (strict mode)
- **Package Manager**: Bun
- **Styling**: Tailwind CSS v4 with dark mode support
- **UI Components**: shadcn/ui
- **Linting & Formatting**: Biome
- **Backend**: Supabase (auth + database + RLS)
- **Payments**: Stripe (to be integrated)

## Project Structure

```
tfc-dashboard/
├── src/
│   ├── components/        # Reusable UI components
│   │   └── ui/           # shadcn/ui components
│   ├── features/         # Feature modules
│   │   ├── members/      # Member management
│   │   ├── subscriptions/# Subscription management
│   │   └── payments/     # Payment processing
│   ├── lib/              # Utility functions
│   ├── routes/           # File-based routing
│   │   ├── index.tsx     # Home page
│   │   ├── login.tsx     # Login page
│   │   └── dashboard/    # Dashboard routes
│   └── server/           # Server-side utilities
│       └── supabase.server.ts # Supabase auth utilities
├── biome.json            # Biome configuration
├── components.json       # shadcn/ui configuration
└── tsconfig.json         # TypeScript configuration
```

## Getting Started

### Prerequisites

- Bun installed (https://bun.sh)
- Supabase account (https://supabase.com)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```

3. Copy `.env.example` to `.env` and fill in your Supabase credentials:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   bun run dev
   ```

The app will be available at http://localhost:3000

## Available Scripts

- `bun run dev` - Start development server on port 3000
- `bun run build` - Build for production
- `bun run preview` - Preview production build
- `bun run lint` - Run Biome linter
- `bun run lint:fix` - Fix linting issues
- `bun run format` - Format code with Biome
- `bun run check` - Run lint and format with auto-fix
- `bun run typecheck` - Run TypeScript type checking
- `bun run test` - Run tests with Vitest

## Routes

- `/` - Home page
- `/login` - Authentication page
- `/dashboard` - Dashboard layout with navigation
- `/dashboard/` - Dashboard home with stats

## Environment Variables

See `.env.example` for required environment variables:

- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Your Supabase anonymous key

## Path Aliases

The following path aliases are configured in `tsconfig.json`:

- `@/*` - src/
- `@components/*` - src/components/
- `@server/*` - src/server/
- `@features/*` - src/features/
- `@routes/*` - src/routes/
- `@data/*` - src/data/

## Supabase Authentication

The project includes server-side Supabase utilities in `src/server/supabase.server.ts`:

- `createSupabaseClient()` - Create a basic Supabase client
- `createSupabaseClientWithAuth(accessToken)` - Create an authenticated client
- `signInWithEmail(email, password)` - Sign in with email/password
- `signOut(accessToken)` - Sign out the current user
- `getSession(accessToken)` - Get the current user session
- `verifyAuth(accessToken)` - Verify if a user is authenticated

## Adding shadcn/ui Components

To add new shadcn/ui components, use the CLI:

```bash
bunx shadcn@latest add button
bunx shadcn@latest add card
# etc.
```

Components will be added to `src/components/ui/`.

## Next Steps

- [ ] Set up Supabase database schema
- [ ] Implement authentication flow
- [ ] Create member management features
- [ ] Implement subscription management
- [ ] Integrate Stripe for payments
- [ ] Add RLS policies in Supabase
- [ ] Set up automated testing
- [ ] Add error boundaries
- [ ] Implement loading states
- [ ] Add toast notifications

## Code Style

This project uses Biome for linting and formatting with the following rules:

- Single quotes for strings
- Trailing commas
- Semicolons as needed (ASI)
- 2-space indentation
- 100 character line width

Run `bun run check` before committing to ensure code quality.

## Learn More

- [TanStack Start](https://tanstack.com/start)
- [TanStack Router](https://tanstack.com/router)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Biome](https://biomejs.dev)
- [Supabase](https://supabase.com/docs)

## License

Private - All rights reserved
