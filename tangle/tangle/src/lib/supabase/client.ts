import { createClient as createSupabaseClient, SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

/**
 * Idempotent singleton Supabase client.
 * Only creates a client if NEXT_PUBLIC_SUPABASE_URL and
 * NEXT_PUBLIC_SUPABASE_ANON_KEY are present (spec §16).
 */
export function createClient(): SupabaseClient {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    // Exact message required by spec §16 / §17
    console.error(
      "Faltan claves de Supabase. Revisá .env.local y reiniciá el dev server."
    );
    throw new Error(
      "Faltan claves de Supabase. Revisá .env.local y reiniciá el dev server."
    );
  }

  client = createSupabaseClient(url, anonKey);
  return client;
}

export default createClient;
