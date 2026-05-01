import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-5">
      <section className="card space-y-3">
        <h1 className="text-2xl font-bold text-campus">徐州医科大学大学生交友恋爱匹配</h1>
        <p className="text-slate-700">
          校园简约风匹配平台，每周收集问卷并在周四统一进行 AI 匹配，结果通过企业微信机器人推送。
        </p>
      </section>

      <section className="card space-y-2">
        <h2 className="text-lg font-semibold">活动规则</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>开放填写日：周一、周二、周三、周五、周六、周日。</li>
          <li>周四全天禁止填写问卷。</li>
          <li>每位同学每周仅可提交一次问卷。</li>
          <li>匹配按类型一致、专业优先、性格相似等规则执行。</li>
        </ul>
      </section>

      <section className="card flex flex-wrap gap-3">
        <Link href="/questionnaire" className="btn">
          进入问卷
        </Link>
        <Link href="/history" className="btn bg-slate-700 hover:opacity-90">
          查看匹配历史
        </Link>
      </section>
    </div>
  );
}
