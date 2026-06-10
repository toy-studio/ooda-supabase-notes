import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./env";

/**
 * Supabase client built from runtime config. The anon key is *designed* to be
 * public — your data is protected by Row Level Security (see supabase/schema.sql),
 * not by hiding the key. That's why this app can be a pure static site.
 */
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
