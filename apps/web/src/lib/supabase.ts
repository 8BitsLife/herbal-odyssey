import { createClient } from "@supabase/supabase-js";

// The publishable key is safe to ship in client code by design — row-level
// security and auth policies gate everything sensitive. Env vars can override
// these for a different Supabase project (e.g. a staging instance).
const url =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ??
  "https://lodsbwegiiyzjrwawptu.supabase.co";
const key =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ??
  "sb_publishable_v6uPf1GkUuFpCPlqZDIdmA_3wKrjTzv";

export const supabase = createClient(url, key);
