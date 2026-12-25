import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Creates a server-only Supabase admin client using the service role key.
 * Never import this module from client components.
 */
export function getSupabaseAdminClient():
  | { configured: true; client: SupabaseClient }
  | { configured: false; missingKeys: string[] } {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const missingKeys: string[] = [];
  if (!url || url.includes("your-project-id")) missingKeys.push("SUPABASE_URL");
  if (!serviceRoleKey || serviceRoleKey.includes("your-supabase-service-role-key")) {
    missingKeys.push("SUPABASE_SERVICE_ROLE_KEY");
  }

  if (missingKeys.length > 0) {
    return { configured: false, missingKeys };
  }

  const client = createClient(url!, serviceRoleKey!, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return { configured: true, client };
}
