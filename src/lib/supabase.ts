import { createClient } from "@supabase/supabase-js";
import { env } from "./env";

export function createAnonClient() {
  return createClient(env.supabaseUrl, env.supabaseAnonKey);
}

export function createServiceClient() {
  if (!env.supabaseServiceRoleKey) {
    throw new Error("缺少 SUPABASE_SERVICE_ROLE_KEY");
  }
  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { persistSession: false }
  });
}
