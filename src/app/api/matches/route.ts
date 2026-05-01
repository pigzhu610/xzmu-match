import { createServiceClient } from "@/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const studentId = searchParams.get("student_id");
  if (!studentId) return Response.json({ error: "缺少 student_id" }, { status: 400 });

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("match_records")
    .select("*")
    .or(`student_a_id.eq.${studentId},student_b_id.eq.${studentId}`)
    .order("created_at", { ascending: false });

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ data });
}
