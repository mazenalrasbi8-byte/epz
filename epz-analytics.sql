-- =====================================================================
-- EPZ analytics — Supabase setup (free tier). Run ONCE in the Supabase SQL editor:
--   Dashboard > SQL Editor > New query > paste this whole file > Run.
-- It only ADDS new objects whose names start with epz_an_ / epz_log. It does not change or delete
-- anything that exists (board, visits, duels, gr_* …). Safe to run again.
-- The teacher functions use your existing teacher code: they check it with teacher_overview().
-- =====================================================================

-- one row per student phone (the id is the same as in the board: localStorage "epz-sid")
create table if not exists epz_an_students (
  sid         text primary key,
  secret_hash text not null,
  name        text not null default '',
  grade       text not null default '',
  cls         text not null default '',
  gr_pid      text,
  first_seen  timestamptz not null default now(),
  last_seen   timestamptz not null default now(),
  history_at  timestamptz
);

-- one row per activity, visit counter or time-on-site session. (sid, eid) is unique, so a record sent twice is stored once.
create table if not exists epz_an_events (
  id          bigserial primary key,
  sid         text not null references epz_an_students(sid) on delete cascade,
  eid         text not null,
  kind        text not null,              -- run | session | visit | reward
  mode        text not null default '',   -- easy medium hard skills quick book bookrush gaterush boss word box app …
  skill       text not null default '',
  topic       text not null default '',
  level       text not null default '',
  started_at  timestamptz not null,
  ended_at    timestamptz,
  dur_s       int  not null default 0,
  score       int  not null default 0,
  correct     int  not null default 0,
  wrong       int  not null default 0,
  status      text not null default 'done', -- done | fail | quit | interrupted
  extra       jsonb,
  src         text not null default 'live', -- live | history (real records that were saved on the phone before this was installed)
  created_at  timestamptz not null default now(),
  unique (sid, eid)
);
create index if not exists epz_an_events_time on epz_an_events (started_at);
create index if not exists epz_an_events_sid_time on epz_an_events (sid, started_at);

-- students removed in the teacher panel: their old phone id can not write again
create table if not exists epz_an_removed (sid text primary key, at timestamptz not null default now());
-- short-lived memory of a checked teacher code (only its hash), so the code is not checked again on every call
create table if not exists epz_an_auth (h text primary key, until timestamptz not null);

alter table epz_an_students enable row level security;
alter table epz_an_events   enable row level security;
alter table epz_an_removed  enable row level security;
alter table epz_an_auth     enable row level security;
-- no policies on purpose: the site can only use the functions below.
revoke all on epz_an_students, epz_an_events, epz_an_removed, epz_an_auth from anon, authenticated;

create or replace function epz_an_hash(s text) returns text
language sql immutable as $$ select encode(sha256(convert_to(coalesce(s,''),'utf8')),'hex') $$;

-- ---------------------------------------------------------------- student side: send records
create or replace function epz_log(p_sid text, p_secret text, p_name text, p_grade text, p_cls text, p_events jsonb, p_history boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me epz_an_students; e jsonb; n int := 0; ex jsonb; t0 timestamptz; t1 timestamptz;
begin
  if p_sid is null or length(p_sid) < 16 or length(p_sid) > 64 or p_secret is null or length(p_secret) < 32 then
    return jsonb_build_object('ok', false, 'error', 'bad credentials');
  end if;
  if exists (select 1 from epz_an_removed where sid = p_sid) then return jsonb_build_object('ok', false, 'error', 'removed'); end if;
  select * into me from epz_an_students where sid = p_sid;
  if not found then
    insert into epz_an_students (sid, secret_hash, name, grade, cls)
    values (p_sid, epz_an_hash(p_secret), left(coalesce(p_name,''),40), left(coalesce(p_grade,''),8), left(coalesce(p_cls,''),12))
    returning * into me;
  elsif me.secret_hash <> epz_an_hash(p_secret) then
    return jsonb_build_object('ok', false, 'error', 'bad credentials');
  else
    update epz_an_students set name = left(coalesce(nullif(p_name,''), name),40), grade = left(coalesce(p_grade,''),8), cls = left(coalesce(p_cls,''),12),
           last_seen = now(), history_at = case when p_history then now() else history_at end
     where sid = p_sid;
  end if;
  if jsonb_typeof(p_events) <> 'array' then return jsonb_build_object('ok', true, 'n', 0); end if;
  for e in select * from jsonb_array_elements(p_events) limit 150 loop
    begin
      t0 := (e->>'started_at')::timestamptz;
      t1 := coalesce((e->>'ended_at')::timestamptz, t0);
      if t0 is null or t0 < now() - interval '2 years' or t0 > now() + interval '1 day' then continue; end if;
      if coalesce(e->>'eid','') = '' or coalesce(e->>'kind','') not in ('run','session','visit','reward') then continue; end if;
      ex := case when jsonb_typeof(e->'extra') = 'object' then e->'extra' else null end;
      if ex is not null and length(ex::text) > 8000 then ex := ex - 'm'; end if;
      if ex is not null and length(ex::text) > 8000 then ex := null; end if;
      insert into epz_an_events (sid, eid, kind, mode, skill, topic, level, started_at, ended_at, dur_s, score, correct, wrong, status, extra, src)
      values (p_sid, left(e->>'eid',80), e->>'kind', left(coalesce(e->>'mode',''),20), left(coalesce(e->>'skill',''),20), left(coalesce(e->>'topic',''),80),
              left(coalesce(e->>'level',''),20), t0, t1,
              least(greatest(coalesce((e->>'dur_s')::numeric,0),0),14400)::int,
              least(greatest(coalesce((e->>'score')::numeric,0),-100000),100000)::int,
              least(greatest(coalesce((e->>'correct')::numeric,0),0),10000)::int,
              least(greatest(coalesce((e->>'wrong')::numeric,0),0),10000)::int,
              case when e->>'status' in ('done','fail','quit','interrupted') then e->>'status' else 'done' end,
              ex, case when p_history then 'history' else 'live' end)
      on conflict (sid, eid) do update set
        mode = excluded.mode, skill = excluded.skill, topic = excluded.topic, level = excluded.level, ended_at = excluded.ended_at,
        dur_s = excluded.dur_s, score = excluded.score, correct = excluded.correct, wrong = excluded.wrong, status = excluded.status, extra = excluded.extra;
      n := n + 1;
    exception when others then null;   -- one bad record never blocks the others
    end;
  end loop;
  return jsonb_build_object('ok', true, 'n', n);
end $$;

-- once per phone: link the Gate Rush player of this phone and copy its finished races from before the log started
create or replace function epz_log_gr(p_sid text, p_secret text, p_gr_pid text, p_gr_secret text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me epz_an_students; ok boolean; n int := 0;
begin
  select * into me from epz_an_students where sid = p_sid;
  if not found or me.secret_hash <> epz_an_hash(p_secret) then return jsonb_build_object('ok', false, 'error', 'bad credentials'); end if;
  if to_regclass('public.gr_players') is null or to_regclass('public.gr_runs') is null then return jsonb_build_object('ok', true, 'n', 0); end if;
  execute 'select exists (select 1 from gr_players where pid = $1 and secret_hash = $2)' into ok using p_gr_pid, epz_an_hash(p_gr_secret);
  if not ok then return jsonb_build_object('ok', false, 'error', 'gate rush id'); end if;
  update epz_an_students set gr_pid = p_gr_pid where sid = p_sid;
  execute 'insert into epz_an_events (sid, eid, kind, mode, topic, started_at, ended_at, dur_s, score, correct, wrong, status, extra, src)
    select $1, ''h-gr-'' || r.id, ''run'', ''gaterush'', ''race'', r.started_at, r.finished_at, greatest(0, coalesce(r.time_ms,0) / 1000),
           coalesce(r.score,0), coalesce(r.correct,0), greatest(0, coalesce(r.total,0) - coalesce(r.correct,0)), ''done'',
           jsonb_build_object(''coins'', r.coins, ''hits'', r.hits, ''total'', r.total, ''time_ms'', r.time_ms, ''scored'', r.scored, ''finish'', 1), ''history''
      from gr_runs r where r.pid = $2 and r.finished_at is not null and r.finished_at < $3
    on conflict (sid, eid) do nothing' using p_sid, p_gr_pid, me.first_seen;
  get diagnostics n = row_count;
  return jsonb_build_object('ok', true, 'n', n);
end $$;

-- ---------------------------------------------------------------- teacher side
-- the teacher code is the same as the Teacher panel's: checked once with teacher_overview(), then remembered for 12 hours (hash only)
create or replace function epz_an_ok(p_code text) returns boolean
language plpgsql security definer set search_path = public as $$
declare hh text := epz_an_hash('epz-teacher|' || coalesce(p_code,'')); r jsonb;
begin
  if coalesce(p_code,'') = '' then return false; end if;
  if exists (select 1 from epz_an_auth where h = hh and until > now()) then return true; end if;
  begin
    execute 'select to_jsonb(teacher_overview($1))' into r using p_code;
  exception when others then return false;
  end;
  if coalesce(r->>'ok','') = 'true' then
    delete from epz_an_auth where until < now();
    insert into epz_an_auth (h, until) values (hh, now() + interval '12 hours') on conflict (h) do update set until = excluded.until;
    return true;
  end if;
  return false;
end $$;

-- everything the dashboard needs for one date range, already added up
create or replace function epz_an_summary(p_code text, p_from timestamptz, p_to timestamptz)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not epz_an_ok(p_code) then return jsonb_build_object('ok', false, 'error', 'code'); end if;
  return jsonb_build_object('ok', true, 'now', now(),
    'since', (select min(started_at) from epz_an_events where src = 'live'),
    'students', (select coalesce(jsonb_agg(jsonb_build_array(sid, name, grade, cls, first_seen, last_seen, history_at)), '[]'::jsonb) from epz_an_students),
    -- per student, kind, mode, skill and topic
    'rows', (select coalesce(jsonb_agg(jsonb_build_array(sid, kind, mode, skill, topic, n, done, fail, quit, dur, score, best, correct, wrong, coins, hits, fin, stage, last)), '[]'::jsonb) from (
       select sid, kind, mode, skill, topic, count(*) n,
              count(*) filter (where status = 'done') done, count(*) filter (where status = 'fail') fail,
              count(*) filter (where status in ('quit','interrupted')) quit,
              sum(dur_s) dur, sum(score) score, max(score) best, sum(correct) correct, sum(wrong) wrong,
              sum(coalesce((extra->>'coins')::int, 0)) coins, sum(coalesce((extra->>'hits')::int, 0)) hits,
              count(*) filter (where (extra->>'finish') = '1') fin,
              max(coalesce((extra->>'stage')::int, 0)) stage, max(started_at) last
         from epz_an_events where started_at >= p_from and started_at < p_to and kind <> 'session'
        group by sid, kind, mode, skill, topic) a),
    -- per student, day and mode (sessions: time on EPZ)
    'days', (select coalesce(jsonb_agg(jsonb_build_array(sid, d, kind, mode, n, dur, correct, wrong, score)), '[]'::jsonb) from (
       select sid, (started_at at time zone 'Asia/Muscat')::date d, kind, mode, count(*) n, sum(dur_s) dur, sum(correct) correct, sum(wrong) wrong, sum(score) score
         from epz_an_events where started_at >= p_from and started_at < p_to and kind in ('run','session')
        group by 1, 2, 3, 4) b),
    -- right / total answers per student and skill (a mixed round is split into its skills)
    'skills', (select coalesce(jsonb_agg(jsonb_build_array(sid, sk, c, t)), '[]'::jsonb) from (
       select e.sid, x.key sk, sum(least(greatest(coalesce((x.value->>0)::numeric,0),0),10000))::int c, sum(least(greatest(coalesce((x.value->>1)::numeric,0),0),10000))::int t
         from epz_an_events e,
              jsonb_each(case when jsonb_typeof(coalesce(e.extra->'skc', e.extra->'sk')) = 'object' then coalesce(e.extra->'skc', e.extra->'sk')
                              else jsonb_build_object(coalesce(nullif(e.skill,''),'other'), jsonb_build_array(e.correct, e.correct + e.wrong)) end) x
        where e.kind = 'run' and e.started_at >= p_from and e.started_at < p_to and jsonb_typeof(x.value) = 'array'
        group by 1, 2) s),
    -- readable names of topics (Book lessons, practice activities)
    'titles', (select coalesce(jsonb_object_agg(k, t), '{}'::jsonb) from (
       select distinct on (mode, topic) mode || ':' || topic k, extra->>'title' t
         from epz_an_events where started_at >= p_from and started_at < p_to and kind = 'run' and coalesce(extra->>'title','') <> ''
        order by mode, topic, started_at desc) c));
end $$;

-- one student: every record in the range (for the profile, the timeline and the mistakes)
create or replace function epz_an_student(p_code text, p_sid text, p_from timestamptz, p_to timestamptz)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not epz_an_ok(p_code) then return jsonb_build_object('ok', false, 'error', 'code'); end if;
  return jsonb_build_object('ok', true,
    'student', (select to_jsonb(s) - 'secret_hash' from epz_an_students s where sid = p_sid),
    'events', (select coalesce(jsonb_agg(jsonb_build_array(kind, mode, skill, topic, level, started_at, ended_at, dur_s, score, correct, wrong, status, extra, src) order by started_at desc), '[]'::jsonb)
                 from (select * from epz_an_events where sid = p_sid and started_at >= p_from and started_at < p_to and kind <> 'visit' order by started_at desc limit 3000) e));
end $$;

-- the questions answered wrongly most often by a group of students
create or replace function epz_an_mistakes(p_code text, p_from timestamptz, p_to timestamptz, p_sids text[] default null)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not epz_an_ok(p_code) then return jsonb_build_object('ok', false, 'error', 'code'); end if;
  return jsonb_build_object('ok', true, 'rows', (select coalesce(jsonb_agg(jsonb_build_array(q, r, s, mode, n, students, given)), '[]'::jsonb) from (
    select m->>'q' q, m->>'r' r, coalesce(m->>'s','') s, min(e.mode) mode, count(*) n, count(distinct e.sid) students,
           (array_agg(m->>'a' order by e.started_at desc))[1:3] given
      from epz_an_events e, jsonb_array_elements(case when jsonb_typeof(e.extra->'m') = 'array' then e.extra->'m' else '[]'::jsonb end) m
     where e.kind = 'run' and e.started_at >= p_from and e.started_at < p_to and (p_sids is null or e.sid = any(p_sids))
     group by 1, 2, 3 order by count(*) desc, count(distinct e.sid) desc limit 80) x));
end $$;

-- every record of a group of students (CSV export of the activity history)
create or replace function epz_an_events(p_code text, p_from timestamptz, p_to timestamptz, p_sids text[] default null, p_limit int default 20000)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not epz_an_ok(p_code) then return jsonb_build_object('ok', false, 'error', 'code'); end if;
  return jsonb_build_object('ok', true, 'rows', (select coalesce(jsonb_agg(jsonb_build_array(sid, kind, mode, skill, topic, level, started_at, ended_at, dur_s, score, correct, wrong, status, src,
             case when jsonb_typeof(extra->'m') = 'array' then jsonb_array_length(extra->'m') else 0 end, extra->>'coins', extra->>'hits', extra->>'title') order by started_at), '[]'::jsonb)
      from (select * from epz_an_events where started_at >= p_from and started_at < p_to and kind <> 'visit' and (p_sids is null or sid = any(p_sids))
            order by started_at desc limit least(greatest(coalesce(p_limit,20000),1),50000)) e));
end $$;

-- the Teacher panel's Remove button also removes the student's records here
create or replace function epz_an_delete(p_code text, p_sid text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not epz_an_ok(p_code) then return jsonb_build_object('ok', false, 'error', 'code'); end if;
  delete from epz_an_students where sid = p_sid;   -- its records go with it (on delete cascade)
  insert into epz_an_removed (sid) values (p_sid) on conflict (sid) do nothing;
  return jsonb_build_object('ok', true);
end $$;

grant execute on function epz_log(text, text, text, text, text, jsonb, boolean), epz_log_gr(text, text, text, text),
  epz_an_summary(text, timestamptz, timestamptz), epz_an_student(text, text, timestamptz, timestamptz),
  epz_an_mistakes(text, timestamptz, timestamptz, text[]), epz_an_events(text, timestamptz, timestamptz, text[], int),
  epz_an_delete(text, text) to anon, authenticated;
revoke execute on function epz_an_ok(text) from anon, authenticated, public;

-- make the new functions usable at once, then show that everything was created
notify pgrst, 'reload schema';
select case when count(*) = 8 then 'EPZ analytics is ready' else 'Something is missing: run the whole file again' end as result
  from pg_proc where proname in ('epz_log','epz_log_gr','epz_an_ok','epz_an_summary','epz_an_student','epz_an_mistakes','epz_an_events','epz_an_delete');
