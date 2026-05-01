'use client';

import { useState } from 'react';

export default function QuestionnairePage() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const data = {
      // 不用学号，用这三个做唯一标识
      name: formData.get('name'),
      college: formData.get('college'),
      grade: formData.get('grade'),

      gender: formData.get('gender'),
      target_gender: formData.get('target_gender'),
      target_college: formData.get('target_college'),
      target_grade: formData.get('target_grade'),
      personality: formData.get('personality'),
      target_personality: formData.get('target_personality'),
      life_attitude: formData.get('life_attitude'),
      target_life_attitude: formData.get('target_life_attitude'),
      love_style: formData.get('love_style'),
      humor: formData.get('humor'),
      target_humor: formData.get('target_humor'),
      empathy: formData.get('empathy'),
      target_empathy: formData.get('target_empathy'),
      meet_mode: formData.get('meet_mode'),
      future_view: formData.get('future_view'),
      contact_info: formData.get('contact_info'),

      hobbies: formData.getAll('hobbies'),
      target_hobbies: formData.getAll('target_hobbies'),
    };

    console.log('用户问卷提交数据：', data);

    setLoading(true);
    try {
      // 👉 后端API会校验：本周是否已有【姓名+学院+年级】的记录
      const res = await fetch('/api/submit-questionnaire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || '提交失败');

      alert('问卷提交成功！');
    } catch (err: any) {
      console.error('提交报错：', err);
      alert(err.message || '提交失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <h1 className="mb-4 text-xl font-semibold">问卷填写</h1>
      <p className="mb-4 text-sm text-gray-600">
        【以上问题仅用于匹配算法，所有信息严格保密，请放心填写～】
      </p >
      <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
        {/* 👉 姓名（用于防重+联系） */}
        <label className="flex flex-col gap-1">
          <span className="label">姓名</span>
          <input name="name" required className="input" placeholder="请输入你的姓名" />
        </label>

        {/* 1. 您的性别 */}
        <label className="flex flex-col gap-1">
          <span className="label">您的性别是</span>
          <div className="flex gap-4">
            <label><input type="radio" name="gender" value="男" required /> 男</label>
            <label><input type="radio" name="gender" value="女" required /> 女</label>
          </div>
        </label>

        {/* 2. 希望匹配的性别 */}
        <label className="flex flex-col gap-1">
          <span className="label">您希望匹配的性别是</span>
          <div className="flex gap-4">
            <label><input type="radio" name="target_gender" value="男" required /> 男</label>
            <label><input type="radio" name="target_gender" value="女" required /> 女</label>
          </div>
        </label>

        {/* 3. 所在学院（防重关键字段） */}
        <label className="flex flex-col gap-1">
          <span className="label">您所在学院是</span>
          <input name="college" required className="input" />
        </label>

        {/* 4. 希望匹配对象学院 */}
        <label className="flex flex-col gap-1">
          <span className="label">您希望匹配对象所在学院是</span>
          <input name="target_college" required className="input" />
        </label>

        {/* 5. 您的年级（防重关键字段） */}
        <label className="flex flex-col gap-1">
          <span className="label">您的年级是</span>
          <input name="grade" required className="input" />
        </label>

        {/* 6. 希望匹配对象年级 */}
        <label className="flex flex-col gap-1">
          <span className="label">您希望匹配对象的年级是</span>
          <input name="target_grade" required className="input" />
        </label>

        {/* 7. 性格自评 */}
        <label className="flex flex-col gap-1">
          <span className="label">下列最符合您的是</span>
          <div className="grid grid-cols-2 gap-2">
            <label><input type="radio" name="personality" value="热情开朗" required /> 热情开朗</label>
            <label><input type="radio" name="personality" value="内敛慢热" required /> 内敛慢热</label>
            <label><input type="radio" name="personality" value="外热内冷" required /> 外热内冷</label>
            <label><input type="radio" name="personality" value="外冷内热" required /> 外冷内热</label>
          </div>
        </label>

        {/* 8. 匹配性格 */}
        <label className="flex flex-col gap-1">
          <span className="label">您希望匹配对象是</span>
          <div className="grid grid-cols-2 gap-2">
            <label><input type="radio" name="target_personality" value="热情开朗" required /> 热情开朗</label>
            <label><input type="radio" name="target_personality" value="内敛慢热" required /> 内敛慢热</label>
            <label><input type="radio" name="target_personality" value="外热内冷" required /> 外热内冷</label>
            <label><input type="radio" name="target_personality" value="外冷内热" required /> 外冷内热</label>
            <label><input type="radio" name="target_personality" value="随缘" required /> 随缘</label>
          </div>
        </label>

        {/* 9. 生活态度自评 */}
        <label className="flex flex-col gap-1">
          <span className="label">下列最符合您的是</span>
          <div className="flex flex-col gap-1">
            <label><input type="radio" name="life_attitude" value="独立有主见，有原则有想法" required /> 独立有主见，有原则有想法</label>
            <label><input type="radio" name="life_attitude" value="温和佛系，包容度高，不喜争执" required /> 温和佛系，包容度高，不喜争执</label>
          </div>
        </label>

        {/* 10. 匹配生活态度 */}
        <label className="flex flex-col gap-1">
          <span className="label">您希望匹配对象是</span>
          <div className="flex flex-col gap-1">
            <label><input type="radio" name="target_life_attitude" value="独立有主见，有原则有想法" required /> 独立有主见，有原则有想法</label>
            <label><input type="radio" name="target_life_attitude" value="温和佛系，包容度高，不喜争执" required /> 温和佛系，包容度高，不喜争执</label>
            <label><input type="radio" name="target_life_attitude" value="随缘" required /> 随缘</label>
          </div>
        </label>

        {/* 11. 感情观 */}
        <label className="flex flex-col gap-1">
          <span className="label">下列最符合您的是</span>
          <div className="flex flex-col gap-1">
            <label><input type="radio" name="love_style" value="我希望有新鲜感的生活，一成不变很无聊" required /> 我希望有新鲜感的生活，一成不变很无聊</label>
            <label><input type="radio" name="love_style" value="我不追求一时轰轰烈烈的新鲜感，更偏爱细水流长的安稳" required /> 我不追求一时轰轰烈烈的新鲜感，更偏爱细水流长的安稳</label>
          </div>
        </label>

        {/* 12. 幽默特质自评 */}
        <label className="flex flex-col gap-1">
          <span className="label">下列最符合您的是</span>
          <div className="flex gap-4">
            <label><input type="radio" name="humor" value="沉稳，正经" required /> 沉稳，正经</label>
            <label><input type="radio" name="humor" value="幽默，爱开玩笑" required /> 幽默，爱开玩笑</label>
          </div>
        </label>

        {/* 13. 匹配幽默特质 */}
        <label className="flex flex-col gap-1">
          <span className="label">您希望匹配对象是</span>
          <div className="flex gap-4">
            <label><input type="radio" name="target_humor" value="沉稳，正经" required /> 沉稳，正经</label>
            <label><input type="radio" name="target_humor" value="幽默，爱开玩笑" required /> 幽默，爱开玩笑</label>
            <label><input type="radio" name="target_humor" value="随缘" required /> 随缘</label>
          </div>
        </label>

        {/* 14. 共情特质自评 */}
        <label className="flex flex-col gap-1">
          <span className="label">下列最符合您的是</span>
          <div className="flex gap-4">
            <label><input type="radio" name="empathy" value="心思细腻，擅长共情" required /> 心思细腻，擅长共情</label>
            <label><input type="radio" name="empathy" value="大大咧咧，不内耗" required /> 大大咧咧，不内耗</label>
          </div>
        </label>

        {/* 15. 匹配共情特质 */}
        <label className="flex flex-col gap-1">
          <span className="label">您希望匹配对象是</span>
          <div className="flex gap-4">
            <label><input type="radio" name="target_empathy" value="心思细腻，擅长共情" required /> 心思细腻，擅长共情</label>
            <label><input type="radio" name="target_empathy" value="大大咧咧，不内耗" required /> 大大咧咧，不内耗</label>
            <label><input type="radio" name="target_empathy" value="随缘" required /> 随缘</label>
          </div>
        </label>

        {/* 16. 相处模式 */}
        <label className="flex flex-col gap-1">
          <span className="label">您希望与匹配对象的相处模式是</span>
          <div className="flex flex-col gap-1">
            <label><input type="radio" name="meet_mode" value="线上多聊聊再约线下见面" required /> 线上多聊聊再约线下见面</label>
            <label><input type="radio" name="meet_mode" value="先线下破冰，面对面交流更有人情味" required /> 先线下破冰，面对面交流更有人情味</label>
          </div>
        </label>

        {/* 17. 未来设想 */}
        <label className="flex flex-col gap-1">
          <span className="label">您对未来的设想是</span>
          <div className="flex flex-col gap-1">
            <label><input type="radio" name="future_view" value="事业为重，持续提升自己，不想安于现状" required /> 事业为重，持续提升自己，不想安于现状</label>
            <label><input type="radio" name="future_view" value="顺其自然，只想平平淡淡、轻松自在过好每一天" required /> 顺其自然，只想平平淡淡、轻松自在过好每一天</label>
          </div>
        </label>

        {/* 18. 爱好 多选 */}
        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="label">您的爱好是【可多选】</span>
          <div className="grid grid-cols-3 gap-2">
            <label><input type="checkbox" name="hobbies" value="游戏" /> 游戏</label>
            <label><input type="checkbox" name="hobbies" value="画画" /> 画画</label>
            <label><input type="checkbox" name="hobbies" value="电影" /> 电影</label>
            <label><input type="checkbox" name="hobbies" value="阅读" /> 阅读</label>
            <label><input type="checkbox" name="hobbies" value="摄影" /> 摄影</label>
            <label><input type="checkbox" name="hobbies" value="声乐" /> 声乐</label>
            <label><input type="checkbox" name="hobbies" value="乐器" /> 乐器</label>
            <label><input type="checkbox" name="hobbies" value="健身" /> 健身</label>
            <label><input type="checkbox" name="hobbies" value="球类运动" /> 球类运动</label>
            <label><input type="checkbox" name="hobbies" value="跑步" /> 跑步</label>
            <label><input type="checkbox" name="hobbies" value="手工" /> 手工</label>
            <label><input type="checkbox" name="hobbies" value="旅游" /> 旅游</label>
            <label><input type="checkbox" name="hobbies" value="舞蹈" /> 舞蹈</label>
            <label><input type="checkbox" name="hobbies" value="追星" /> 追星</label>
            <label><input type="checkbox" name="hobbies" value="其他" /> 其他</label>
          </div>
        </label>

               {/* 19. 匹配爱好 多选 */}
               <label className="flex flex-col gap-1 md:col-span-2">
          <span className="label">您希望匹配对象的爱好是【可多选】发展不了感情也可以拓展一下爱好呀</span>
          <div className="grid grid-cols-3 gap-2">
            <label><input type="checkbox" name="target_hobbies" value="游戏" /> 游戏</label>
            <label><input type="checkbox" name="target_hobbies" value="画画" /> 画画</label>
            <label><input type="checkbox" name="target_hobbies" value="电影" /> 电影</label>
            <label><input type="checkbox" name="target_hobbies" value="阅读" /> 阅读</label>
            <label><input type="checkbox" name="target_hobbies" value="摄影" /> 摄影</label>
            <label><input type="checkbox" name="target_hobbies" value="声乐" /> 声乐</label>
            <label><input type="checkbox" name="target_hobbies" value="乐器" /> 乐器</label>
            <label><input type="checkbox" name="target_hobbies" value="健身" /> 健身</label>
            <label><input type="checkbox" name="target_hobbies" value="球类运动" /> 球类运动</label>
            <label><input type="checkbox" name="target_hobbies" value="跑步" /> 跑步</label>
            <label><input type="checkbox" name="target_hobbies" value="手工" /> 手工</label>
            <label><input type="checkbox" name="target_hobbies" value="旅游" /> 旅游</label>
            <label><input type="checkbox" name="target_hobbies" value="舞蹈" /> 舞蹈</label>
            <label><input type="checkbox" name="target_hobbies" value="追星" /> 追星</label>
            <label><input type="checkbox" name="target_hobbies" value="其他" /> 其他</label>
            <label><input type="checkbox" name="target_hobbies" value="随缘" /> 随缘</label>
          </div>
        </label>

        {/* 20. 联系方式 */}
        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="label">请留下您的学院、年级、班级、姓名，以便我们将匹配结果发送至您的企业微信。</span>
          <input name="contact_info" required className="input" />
        </label>

        {/* 提交按钮 */}
        <button 
          type="submit" 
          className="btn btn-primary md:col-span-2"
          disabled={loading}
        >
          {loading ? '提交中...' : '提交问卷'}
        </button>
      </form>
    </section>
  );
}