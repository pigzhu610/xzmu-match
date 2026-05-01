import { z } from "zod";
import { createServiceClient } from "@/lib/supabase";
import { getWeekStart, isThursday } from "@/lib/time";

const schema = z.object({
  student_id: z.string().min(2),
  name: z.string().min(1),
  college: z.string().min(1),
  major: z.string().min(1),
  class_name: z.string().min(1),
  height_cm: z.coerce.number().min(100).max(230),
  weight_kg: z.coerce.number().min(30).max(200),
  hometown: z.string().min(1),
  match_type: z.enum(["TEAMMATE", "ROMANCE"]),
  self_personality: z.string().min(2),
  target_personality: z.string().min(2),
  wework_user_id: z.string().optional().default("")
});

export async function POST(req: Request) {
  if (isThursday()) {
    return Response.json({ error: "周四全天禁止填写问卷" }, { status: 403 });
  }

  const json = await req.json();
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: "参数不合法", detail: parsed.error.flatten() }, { status: 400 });
  }

  const supabase = createServiceClient();
  const weekStart = getWeekStart();
  const { data: existing, error: checkError } = await supabase
    .from("questionnaires")
    .select("id")
    .eq("student_id", parsed.data.student_id)
    .gte("created_at", weekStart.toISOString())
    .limit(1);

  if (checkError) {
    return Response.json({ error: checkError.message }, { status: 500 });
  }

  if (existing && existing.length > 0) {
    return Response.json({ error: "本周已提交过问卷，请下周再来" }, { status: 429 });
  }

  const { error } = await supabase.from("questionnaires").insert(parsed.data);
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ ok: true });
}
