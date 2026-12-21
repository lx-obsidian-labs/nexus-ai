# Nexus AI — Architecture

**Evidence boundary:** Root README and package manifest inspected; source routes and Supabase schema not audited in this pass.

## Declared stack
- Next.js 16.2.9, React 19.2.4.
- TypeScript and ESLint.
- Supabase JS and SSR clients.
- Zustand for state management.
- Zod for validation.
- React Markdown, remark-gfm and rehype-highlight for rendered content.
- Radix UI components, Tailwind CSS and next-themes.

## Architecture requiring confirmation
Inspect app/src routes, server actions, API handlers and Supabase configuration to establish:
- Which operations execute on server versus browser.
- Whether authentication is enabled and how sessions are managed.
- Which database tables, storage buckets and edge functions are used.
- Whether row-level security is enabled and tested.
- How AI providers are called and how credentials are isolated.

A dependency in package.json does not prove a corresponding runtime integration exists.
