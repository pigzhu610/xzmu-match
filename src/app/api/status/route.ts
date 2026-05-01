import { z } from "zod";
import { createServiceClient } from "@/lib/supabase";

const schema = z.object({
  match_record_id: z.string().uuid(),
  student_id: z.string().min(2),
  status: z.enum(["ONLINE_CHAT", "OFFLINE_MEET", "FURTHER_DEVELOPMENT", "PROJECT_PROGRESS", "NO_CONTACT"]),
  note: z.string().optional().default("")
});

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = schema.safeParse(json);
  if (!parsed.success) return Response.json({ error: "参数不合法" }, { status: 400 });

  const supabase = createServiceClient();
  const payload = parsed.data;
  const { error } = await supabase.from("social_status_logs").insert(payload);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
