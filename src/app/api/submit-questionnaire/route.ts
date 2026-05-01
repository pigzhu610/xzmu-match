import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

// 初始化 Supabase
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// 获取本周周一 0 点时间戳
function getWeekStart() {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const weekStart = new Date(now.setDate(diff));
  weekStart.setHours(0, 0, 0, 0);
  return weekStart.toISOString();
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, college, grade } = data;
    const weekStart = getWeekStart();

    // 校验：同姓名+学院+年级 本周是否已经提交过
    const { data: existRecord } = await supabase
      .from('questionnaires')
      .select('id')
      .eq('name', name)
      .eq('college', college)
      .eq('grade', grade)
      .gte('created_at', weekStart)
      .single();

    if (existRecord) {
      return NextResponse.json(
        { message: '本周已提交过问卷，每周仅限一次' },
        { status: 400 }
      );
    }

    // 没提交过，插入新数据
    const { error } = await supabase
      .from('questionnaires')
      .insert([data]);

    if (error) {
      console.error('入库错误：', error);
      return NextResponse.json(
        { message: '提交失败，请重试' },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: '提交成功' });
  } catch (err) {
    console.error('接口报错：', err);
    return NextResponse.json(
      { message: '服务器错误' },
      { status: 500 }
    );
  }
}