# ooda-supabase-notes

A tiny notes app — **Vite + React 19 + TypeScript + Tailwind v4** — backed by
[Supabase](https://supabase.com). It's a pure **static** site: there's no
server of its own. It reaches Supabase directly from the browser using the
public anon key, protected by Row Level Security.

This is the clean demo of ooda's **`--env` path**: public runtime config
(`SUPABASE_URL` + `SUPABASE_ANON_KEY`) is delivered to the page as
`window.__OODA_ENV__` at serve-time, so you can change it without rebuilding.

> Need a *true secret* in the browser (e.g. an OpenAI key)? That can't be public —
> use the secret-injecting proxy instead. See the companion `ooda-ai-chat` starter.

## Local dev

1. Create a free Supabase project and run [`supabase/schema.sql`](supabase/schema.sql)
   in its SQL editor (creates the `notes` table + RLS policies).
2. `cp .env.example .env` and fill in your project URL + anon key
   (Supabase → Project Settings → API).
3. Install and run:
   ```bash
   npm install
   npm run dev
   ```
   Notes load and add.

## Publish to ooda

```bash
npm run build && ooda publish
# set the two PUBLIC env vars on the site (injected at serve-time):
ooda secrets set SUPABASE_URL=https://xxx.supabase.co --env --sites <slug>
ooda secrets set SUPABASE_ANON_KEY=eyJ...             --env --sites <slug>
# reload {slug}-p.ooda.run — no rebuild needed
```

`ooda.json` declares these in its `secrets` manifest, so you can also run
`ooda secrets check` to see what's missing and be prompted for it.

Change a value later → effective on the next reload, no republish.

## Why the anon key is safe to ship

The Supabase **anon** key is meant to be public. Access is governed by Row
Level Security policies (see `supabase/schema.sql`), not by keeping the key
secret. That's the whole reason a Supabase app can be a static site.
