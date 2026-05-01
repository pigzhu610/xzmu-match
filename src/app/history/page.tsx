"use client";

import { useState } from "react";

const statusOptions = [
  ["ONLINE_CHAT", "线上聊天"],
  ["OFFLINE_MEET", "线下见面"],
  ["FURTHER_DEVELOPMENT", "进一步发展"],
  ["PROJECT_PROGRESS", "正在推进项目"],
  ["NO_CONTACT", "不再联系"]
];

export default function HistoryPage() {
  const [studentId, setStudentId] = useState("");
  const [records, setRecords] = useState<any[]>([]);
  const [msg, setMsg] = useState("");

  const load = async () => {
    setMsg("");
    const res = await fetch(`/api/matches?student_id=${encodeURIComponent(studentId)}`);
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error ?? "查询失败");
      return;
    }
    setRecords(data.data ?? []);
  };

  const saveStatus = async (match_record_id: string, status: string) => {
    const res = await fetch("/api/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ match_record_id, student_id: studentId, status })
    });
    const data = await res.json();
    setMsg(res.ok ? "状态已更新" : data.error ?? "更新失败");
  };

  return (
    <div className="space-y-4">
      <section className="card flex flex-wrap items-end gap-3">
        <label>
          <span className="label">输入学号查看历史</span>
          <input value={studentId} onChange={(e) => setStudentId(e.target.value)} className="input" />
        </label>
        <button className="btn" onClick={load} disabled={!studentId}>
          查询
        </button>
        {msg && <span className="text-sm text-slate-600">{msg}</span>}
      </section>

      <section className="space-y-3">
        {records.map((r) => (
          <article key={r.id} className="card space-y-2">
            <p className="text-sm text-slate-700">
              匹配对象：{r.student_a_id === studentId ? r.student_b_name : r.student_a_name} ｜ 分数：{r.score}
            </p>
            <p className="text-xs text-slate-500">{r.reason}</p>
            <label className="block max-w-xs">
              <span className="label">当前社交状态</span>
              <select className="input" onChange={(e) => saveStatus(r.id, e.target.value)} defaultValue="">
                <option value="" disabled>
                  请选择
                </option>
                {statusOptions.map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </article>
        ))}
      </section>
    </div>
  );
}
