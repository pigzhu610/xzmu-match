const base = process.env.APP_BASE_URL;
const secret = process.env.MATCH_CRON_SECRET!;

if (!base || !secret) {
  throw new Error("请设置 APP_BASE_URL 和 MATCH_CRON_SECRET");
}

async function main() {
  const res = await fetch(`${base}/api/cron/match`, {
    method: "POST",
    headers: {
      "x-cron-secret": secret
    }
  });
  const data = await res.json();
  console.log("match result:", data);
  if (!res.ok) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
