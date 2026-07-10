import { useSyncExternalStore } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

/* Live Supabase session, exposed as a tiny external store so any component
   (header, auth pages) re-renders when someone signs in or out. */

let session: Session | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

supabase.auth.getSession().then(({ data }) => {
  session = data.session;
  emit();
});
supabase.auth.onAuthStateChange((_event, next) => {
  session = next;
  emit();
});

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export function useAuth() {
  const current = useSyncExternalStore(
    subscribe,
    () => session,
    () => null,
  );
  return { session: current, user: current?.user ?? null };
}

export async function signOut() {
  await supabase.auth.signOut();
}

/** Friendly display name: profile name if given, else the email's local part. */
export function displayName(user: { email?: string; user_metadata?: Record<string, unknown> } | null) {
  if (!user) return "";
  const meta = (user.user_metadata?.full_name as string | undefined)?.trim();
  return meta || user.email?.split("@")[0] || "curator";
}
