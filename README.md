# Nexus AI

Nexus AI is a Next.js application for chat, coding assistance, research, and optional web search. The current implementation uses Supabase for authentication and data storage, and NVIDIA NIM-compatible chat completions for AI responses.

> **Project status:** This repository is an active prototype. The presence of application code, configuration, or a deployment manifest does not certify production readiness.

## Requirements

- Node.js compatible with the checked-in Next.js version.
- npm.
- A Supabase project for authentication and persisted application data.
- An NVIDIA NIM API key for AI chat.

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create `.env.local` in the repository root with the values needed for your setup:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NVIDIA_NIM_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Apply the SQL files in `supabase/migrations/` in filename order to the Supabase project before using the database-backed flows. `SUPABASE_SERVICE_ROLE_KEY` and `NVIDIA_NIM_API_KEY` are server-side secrets; do not expose them through `NEXT_PUBLIC_*` variables or commit them.

`NEXT_PUBLIC_APP_URL` is the base URL used for auth callback and password-reset links. When it is unset, local development uses `http://localhost:3000`; deployments can fall back to `VERCEL_URL`.

## Optional web search

The web-search route supports either SerpAPI or Google Custom Search:

```dotenv
SERPAPI_API_KEY=
```

or:

```dotenv
GOOGLE_API_KEY=
GOOGLE_CSE_ID=
```

Keep all search API keys server-side. If neither provider is configured, the application returns an empty result set with a configuration message.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build. |
| `npm run start` | Start the production server after a build. |

No `test` script is declared in the root package manifest. See [Documentation verification](DOCUMENTATION_VERIFICATION.md) for the current evidence matrix and release checks.

## Repository map

- `src/app/` — App Router pages and API routes.
- `src/lib/ai/` — model selection, streaming and tool handling.
- `src/lib/supabase/` — browser and server Supabase clients.
- `src/lib/search.ts` — optional search-provider integrations.
- `supabase/migrations/` — database schema and policy changes.

## Verification

The root manifest provides lint and build commands, but this README does not claim that they have passed on the current checkout. Production operation, security controls, and deployment require separate verification.

**Maintainer:** [LX Obsidian Labs](https://github.com/lx-obsidian-labs)
