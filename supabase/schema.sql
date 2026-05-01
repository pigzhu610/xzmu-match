create extension if not exists "pgcrypto";

create table if not exists questionnaires (
  id uuid primary key default gen_random_uuid(),
  student_id text not null,
  name text not null,
  college text not null,
  major text not null,
  class_name text not null,
  height_cm int not null,
  weight_kg int not null,
  hometown text not null,
  match_type text not null check (match_type in ('TEAMMATE', 'ROMANCE')),
  self_personality text not null,
  target_personality text not null,
  wework_user_id text default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_questionnaires_student_time on questionnaires(student_id, created_at desc);
create index if not exists idx_questionnaires_active on questionnaires(is_active, match_type);

create table if not exists match_records (
  id uuid primary key default gen_random_uuid(),
  student_a_id text not null,
  student_b_id text not null,
  student_a_name text not null,
  student_b_name text not null,
  match_type text not null check (match_type in ('TEAMMATE', 'ROMANCE')),
  score int not null default 0,
  reason text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_match_records_a on match_records(student_a_id, created_at desc);
create index if not exists idx_match_records_b on match_records(student_b_id, created_at desc);

create table if not exists social_status_logs (
  id uuid primary key default gen_random_uuid(),
  match_record_id uuid not null references match_records(id) on delete cascade,
  student_id text not null,
  status text not null check (status in ('ONLINE_CHAT', 'OFFLINE_MEET', 'FURTHER_DEVELOPMENT', 'PROJECT_PROGRESS', 'NO_CONTACT')),
  note text default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_social_status_logs_record on social_status_logs(match_record_id, created_at desc);
create index if not exists idx_social_status_logs_status on social_status_logs(status);

alter table questionnaires enable row level security;
alter table match_records enable row level security;
alter table social_status_logs enable row level security;

drop policy if exists "allow all by service role - questionnaires" on questionnaires;
create policy "allow all by service role - questionnaires" on questionnaires
for all
to service_role
using (true)
with check (true);

drop policy if exists "allow all by service role - match_records" on match_records;
create policy "allow all by service role - match_records" on match_records
for all
to service_role
using (true)
with check (true);

drop policy if exists "allow all by service role - social_status_logs" on social_status_logs;
create policy "allow all by service role - social_status_logs" on social_status_logs
for all
to service_role
using (true)
with check (true);
