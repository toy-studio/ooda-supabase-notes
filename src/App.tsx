import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { isConfigured } from "./env";

interface Note {
  id: number;
  body: string;
  created_at: string;
}

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("notes")
      .select("id, body, created_at")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else {
      setNotes(data ?? []);
      setError(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isConfigured) load();
    else setLoading(false);
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    setSaving(true);
    const { error } = await supabase.from("notes").insert({ body: body.trim() });
    if (error) setError(error.message);
    else {
      setBody("");
      await load();
    }
    setSaving(false);
  };

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 flex justify-center px-4 py-12">
      <div className="w-full max-w-xl">
        <h1 className="text-2xl font-semibold mb-1">Notes</h1>
        <p className="text-sm text-neutral-500 mb-6">
          A published-static app backed by Supabase, configured at serve-time.
        </p>

        {!isConfigured ? (
          <SetupBanner />
        ) : (
          <>
            <form onSubmit={add} className="flex gap-2 mb-6">
              <input
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write a note…"
                className="flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900"
              />
              <button
                type="submit"
                disabled={saving || !body.trim()}
                className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
              >
                {saving ? "Adding…" : "Add"}
              </button>
            </form>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

            {loading ? (
              <p className="text-sm text-neutral-500">Loading…</p>
            ) : notes.length === 0 ? (
              <p className="text-sm text-neutral-500">No notes yet — add the first one.</p>
            ) : (
              <ul className="space-y-2">
                {notes.map((n) => (
                  <li
                    key={n.id}
                    className="rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm"
                  >
                    <p>{n.body}</p>
                    <p className="mt-1 text-xs text-neutral-400">
                      {new Date(n.created_at).toLocaleString()}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </main>
  );
}

function SetupBanner() {
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-4 text-sm text-amber-900">
      <p className="font-medium mb-1">Set your Supabase variables to get started.</p>
      <p className="mb-2 text-amber-800">
        Locally, copy <code>.env.example</code> → <code>.env</code>. On a published ooda
        site, set them as env vars (delivered to the page, no rebuild):
      </p>
      <pre className="overflow-x-auto rounded bg-amber-100/70 p-2 text-xs leading-relaxed">
{`ooda secrets set SUPABASE_URL=https://xxx.supabase.co --env --sites <slug>
ooda secrets set SUPABASE_ANON_KEY=eyJ... --env --sites <slug>`}
      </pre>
      <p className="mt-2 text-amber-800">Then reload — no republish needed.</p>
    </div>
  );
}
