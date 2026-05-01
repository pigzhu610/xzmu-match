import { createServiceClient } from "@/lib/supabase";
import { calcSuccessRate, runMatching } from "@/lib/match";

async function pushToWechat(webhook: string, text: string) {
  await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      msgtype: "text",
      text: { content: text }
    })
  });
}

export async function POST(req: Request) {
  const token = req.headers.get("x-cron-secret");
  const auth = req.headers.get("authorization") ?? "";
  const bearer = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!process.env.MATCH_CRON_SECRET || (token !== process.env.MATCH_CRON_SECRET && bearer !== process.env.MATCH_CRON_SECRET)) {
    return Response.json({ error: "未授权" }, { status: 401 });
  }

  const supabase = createServiceClient();
  const { data: statuses } = await supabase.from("social_status_logs").select("status");
  const avgSuccess = calcSuccessRate((statuses ?? []).map((s) => s.status));

  const { data: candidates, error: qErr } = await supabase
    .from("questionnaires")
    .select("*")
    .eq("is_active", true);
  if (qErr) return Response.json({ error: qErr.message }, { status: 500 });

  const pairs = runMatching(candidates ?? [], avgSuccess);
  for (const pair of pairs) {
    await supabase.from("match_records").insert({
      student_a_id: pair.a.student_id,
      student_b_id: pair.b.student_id,
      student_a_name: pair.a.name,
      student_b_name: pair.b.name,
      match_type: pair.a.match_type,
      score: pair.score,
      reason: pair.reason
    });

    if (process.env.WEWORK_WEBHOOK_URL) {
      const textA = `匹配结果：你本周匹配到 ${pair.b.name}（${pair.b.major}），匹配分 ${pair.score}。`;
      const textB = `匹配结果：你本周匹配到 ${pair.a.name}（${pair.a.major}），匹配分 ${pair.score}。`;
      await pushToWechat(process.env.WEWORK_WEBHOOK_URL, `[${pair.a.student_id}] ${textA}`);
      await pushToWechat(process.env.WEWORK_WEBHOOK_URL, `[${pair.b.student_id}] ${textB}`);
    }
  }

  return Response.json({ ok: true, matched: pairs.length, avgSuccess });
}
