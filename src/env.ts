/**
 * Runtime config. On a published ooda site, env vars set with
 * `ooda secrets set KEY=val --env --sites <slug>` are injected into the page as
 * `window.__OODA_ENV__` at serve-time (no rebuild). Locally we fall back to
 * Vite's `import.meta.env.VITE_*` from a `.env` file. Reading from a runtime
 * object — not `import.meta.env` — is what lets a static build pick up values
 * that were set after it was built.
 */

declare global {
  interface Window {
    __OODA_ENV__?: Record<string, string>;
  }
}

const rt: Record<string, string> =
  (typeof window !== "undefined" && window.__OODA_ENV__) || {};

export const SUPABASE_URL =
  rt.SUPABASE_URL ?? import.meta.env.VITE_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY =
  rt.SUPABASE_ANON_KEY ?? import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";

/** True once both values are present (used to show a friendly setup banner). */
export const isConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
