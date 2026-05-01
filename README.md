# 徐州医科大学大学生交友恋爱匹配网站

基于 `Next.js + Supabase`，支持：
- 问卷提交（周四禁填、每人每周仅一次）
- AI 匹配（同校同专业优先、类型一致、性格与偏好匹配）
- 匹配历史查看
- 社交状态回填（单独表）
- 基于状态数据动态调整匹配权重
- 每周四 13:00 自动匹配
- 企业微信机器人消息推送
- 手机端/电脑端自适应

## 1. 本地启动

> 先确保本机已安装 Node.js 和 npm（建议 Node 20+）

```bash
cd xzmu-match
npm install
cp .env.example .env.local
npm run dev
```

打开 `http://localhost:3000`

---

## 2. Supabase 建库与建表

1. 创建 Supabase 项目。
2. 在 Supabase 控制台 -> SQL Editor。
3. 执行 `supabase/schema.sql` 全量 SQL。

### 必备环境变量（Supabase 项目设置 -> API）

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

---

## 3. 环境变量配置

在 `.env.local` 中填写：

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxx
SUPABASE_SERVICE_ROLE_KEY=xxxx
MATCH_CRON_SECRET=your-random-secret
WEWORK_WEBHOOK_URL=https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=xxxx
TZ=Asia/Shanghai
```

用于脚本触发时再额外设置：

```env
APP_BASE_URL=https://你的线上域名
```

---

## 4. 功能对照说明

1. 首页导航与规则：`src/app/page.tsx` + `src/components/NavBar.tsx`
2. 问卷字段：`src/app/questionnaire/page.tsx`
3. 周四禁填：`src/lib/time.ts` + `src/app/api/submit/route.ts`
4. 每周一次限制：`src/app/api/submit/route.ts`（按 `student_id + 本周起始时间`）
5. Supabase 存储：`questionnaires` 表
6. 匹配历史 + 状态回填：`match_records` + `social_status_logs`
7. 成功率反哺算法：`src/lib/match.ts` 的 `calcSuccessRate + buildAdaptiveWeight`
8. 匹配规则：`src/lib/match.ts`
9. 周四 13:00 匹配：`/api/cron/match`
10. 企业微信推送：`src/app/api/cron/match/route.ts`
11. 响应式：Tailwind + 简洁布局

---

## 5. 定时任务配置（周四 13:00）

你可以选下面任一方式：

### 方式 A：Vercel Cron（推荐）

在 `vercel.json` 添加：

```json
{
  "crons": [
    {
      "path": "/api/cron/match",
      "schedule": "0 13 * * 4"
    }
  ]
}
```

然后在 Vercel 环境变量中设置 `MATCH_CRON_SECRET`，并在 cron 请求头里加 `x-cron-secret`（可通过中间层或改为 URL 参数鉴权）。

### 方式 B：GitHub Actions 定时触发

`.github/workflows/weekly-match.yml` 示例：

```yml
name: Weekly Match
on:
  schedule:
    - cron: "0 5 * * 4" # UTC 05:00 = 北京时间 13:00
  workflow_dispatch:
jobs:
  trigger:
    runs-on: ubuntu-latest
    steps:
      - name: Call cron API
        run: |
          curl -X POST "$APP_BASE_URL/api/cron/match" \
            -H "x-cron-secret: $MATCH_CRON_SECRET"
        env:
          APP_BASE_URL: ${{ secrets.APP_BASE_URL }}
          MATCH_CRON_SECRET: ${{ secrets.MATCH_CRON_SECRET }}
```

---

## 6. 企业微信机器人配置

1. 企业微信群 -> 群机器人 -> 添加机器人。
2. 复制 Webhook 地址，填入 `WEWORK_WEBHOOK_URL`。
3. 如开启“关键词限制”，建议关键词加入：`匹配结果`。
4. 测试：

```bash
curl "$WEWORK_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d '{"msgtype":"text","text":{"content":"匹配系统测试消息"}}'
```

---

## 7. 一键部署（Vercel）

1. 代码推到 GitHub。
2. 在 Vercel 导入仓库。
3. 配置环境变量（同 `.env.local`）。
4. 部署完成后访问域名。
5. 配置定时任务（Vercel Cron 或 GitHub Actions）。

---

## 8. 生产建议（可选增强）

- 接入 Supabase Auth，避免仅靠学号查询/提交。
- 企业微信按用户 ID 单聊推送（当前示例是群机器人文本推送）。
- 增加管理后台查看全局成功率与匹配解释。
- 增加手机号/学号脱敏与隐私协议确认。
