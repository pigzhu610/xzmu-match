import type { SocialStatus } from "./types";

interface Candidate {
  id: string;
  student_id: string;
  name: string;
  major: string;
  college: string;
  match_type: "TEAMMATE" | "ROMANCE";
  self_personality: string;
  target_personality: string;
}

interface PairResult {
  a: Candidate;
  b: Candidate;
  score: number;
  reason: string;
}

const statusScore: Record<SocialStatus, number> = {
  ONLINE_CHAT: 0.25,
  OFFLINE_MEET: 0.5,
  FURTHER_DEVELOPMENT: 1,
  PROJECT_PROGRESS: 0.8,
  NO_CONTACT: 0
};

function overlapScore(a: string, b: string) {
  const sa = new Set(a.split(/[，,\s]+/).filter(Boolean));
  const sb = new Set(b.split(/[，,\s]+/).filter(Boolean));
  if (sa.size === 0 || sb.size === 0) return 0;
  let inter = 0;
  sa.forEach((w) => {
    if (sb.has(w)) inter += 1;
  });
  return inter / Math.max(sa.size, sb.size);
}

export function buildAdaptiveWeight(avgSuccessRate: number) {
  const personalityWeight = avgSuccessRate < 0.5 ? 35 : 25;
  const preferenceWeight = avgSuccessRate < 0.5 ? 35 : 25;
  return {
    sameCollege: 20,
    sameMajor: 20,
    personality: personalityWeight,
    preference: preferenceWeight
  };
}

export function calcPairScore(a: Candidate, b: Candidate, avgSuccessRate: number) {
  if (a.match_type !== b.match_type) return 0;
  const w = buildAdaptiveWeight(avgSuccessRate);
  let score = 0;
  if (a.college === b.college) score += w.sameCollege;
  if (a.major === b.major) score += w.sameMajor;
  score += overlapScore(a.self_personality, b.self_personality) * w.personality;
  score += overlapScore(a.target_personality, b.self_personality) * w.preference;
  score += overlapScore(b.target_personality, a.self_personality) * w.preference;
  return Math.round(score);
}

export function runMatching(candidates: Candidate[], avgSuccessRate: number) {
  const used = new Set<string>();
  const results: PairResult[] = [];
  const sorted = [...candidates];

  for (const a of sorted) {
    if (used.has(a.id)) continue;
    let best: Candidate | null = null;
    let bestScore = -1;
    for (const b of sorted) {
      if (a.id === b.id || used.has(b.id)) continue;
      const score = calcPairScore(a, b, avgSuccessRate);
      if (score > bestScore) {
        best = b;
        bestScore = score;
      }
    }
    if (best && bestScore > 0) {
      used.add(a.id);
      used.add(best.id);
      results.push({
        a,
        b: best,
        score: bestScore,
        reason: `类型一致；${a.major === best.major ? "同专业优先；" : ""}性格与偏好综合得分 ${bestScore}`
      });
    }
  }

  return results;
}

export function calcSuccessRate(statusList: SocialStatus[]) {
  if (statusList.length === 0) return 0.5;
  const sum = statusList.reduce((acc, status) => acc + statusScore[status], 0);
  return sum / statusList.length;
}
