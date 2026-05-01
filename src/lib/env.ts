const must = (v: string | undefined, key: string) => {
  if (!v) throw new Error(`缺少环境变量: ${key}`);
  return v;
};

export const env = {
  supabaseUrl: must(process.env.NEXT_PUBLIC_SUPABASE_URL, "NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey: must(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, "NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  cronSecret: process.env.MATCH_CRON_SECRET,
  weworkWebhook: process.env.WEWORK_WEBHOOK_URL
};
