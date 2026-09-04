-- 공사장 비산먼지 모니터링 — Supabase 스키마 (dust_ 접두어)
-- 적용: Supabase 대시보드 > SQL Editor 에 붙여넣고 실행

-- ─────────────────────────────────────────────
-- 1. 장치
-- ─────────────────────────────────────────────
create table if not exists dust_devices (
  id          text primary key,                 -- 'RD-001'
  name        text not null,                    -- '강남대로 중앙분리대'
  site        text,                             -- 설치 현장
  key_hash    text not null,                    -- 장치 인증키 해시
  interval_s  int  not null default 10,         -- 측정 주기(초)
  created_at  timestamptz not null default now(),
  last_seen   timestamptz                       -- 마지막 수신 시각
);

-- ─────────────────────────────────────────────
-- 2. 측정값
--    (device_id, measured_at) 유니크 → 재전송 시 중복 삽입 자동 차단
-- ─────────────────────────────────────────────
create table if not exists dust_measurements (
  device_id   text not null references dust_devices(id) on delete cascade,
  measured_at timestamptz not null,             -- 장치에서 측정한 시각
  received_at timestamptz not null default now(),-- 서버 도착 시각(지연 파악용)

  pm1_0       smallint,                         -- ㎍/m³ (대기환경 기준)
  pm2_5       smallint,
  pm10        smallint,
  temp        real,                             -- ℃
  humid       real,                             -- %

  -- 센서가 주는 나머지 값도 함께 보관 (지금 안 써도 나중에 못 되살림)
  pm1_0_cf    smallint,
  pm2_5_cf    smallint,
  pm10_cf     smallint,
  n0_3        integer,                          -- 개/0.1L
  n0_5        integer,
  n1_0        integer,
  n2_5        integer,
  n5_0        integer,
  n10         integer,

  primary key (device_id, measured_at)
);

-- 기간 조회용 인덱스 (최신부터 훑는 패턴이 대부분)
create index if not exists idx_dust_meas_device_time
  on dust_measurements (device_id, measured_at desc);

-- ─────────────────────────────────────────────
-- 3. 적재 RPC
--    장치는 anon 키 + 자기 장치키만 알면 됨. 테이블 직접 권한 없음.
-- ─────────────────────────────────────────────
create or replace function dust_ingest(p_device text, p_key text, p_rows jsonb)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  v_hash text;
  v_cnt  int;
begin
  select key_hash into v_hash from dust_devices where id = p_device;
  if v_hash is null or v_hash <> encode(sha256(p_key::bytea), 'hex') then
    raise exception 'unauthorized';
  end if;

  insert into dust_measurements (
    device_id, measured_at, pm1_0, pm2_5, pm10, temp, humid,
    pm1_0_cf, pm2_5_cf, pm10_cf, n0_3, n0_5, n1_0, n2_5, n5_0, n10
  )
  select
    p_device,
    (r->>'t')::timestamptz,
    (r->>'pm1_0')::smallint, (r->>'pm2_5')::smallint, (r->>'pm10')::smallint,
    (r->>'temp')::real,      (r->>'humid')::real,
    (r->>'pm1_0_cf')::smallint, (r->>'pm2_5_cf')::smallint, (r->>'pm10_cf')::smallint,
    (r->>'n0_3')::integer, (r->>'n0_5')::integer, (r->>'n1_0')::integer,
    (r->>'n2_5')::integer, (r->>'n5_0')::integer, (r->>'n10')::integer
  from jsonb_array_elements(p_rows) as r
  on conflict (device_id, measured_at) do nothing;   -- 재전송 중복 무시

  get diagnostics v_cnt = row_count;
  update dust_devices set last_seen = now() where id = p_device;
  return v_cnt;
end;
$$;

-- ─────────────────────────────────────────────
-- 4. 권한 — 테이블은 잠그고 RPC만 열어둔다
-- ─────────────────────────────────────────────
alter table dust_devices      enable row level security;
alter table dust_measurements enable row level security;
revoke all on dust_measurements from anon;
revoke all on dust_devices      from anon;
grant execute on function dust_ingest(text, text, jsonb) to anon;

-- ─────────────────────────────────────────────
-- 5. 집계 뷰 — 원본은 촘촘히, 조회는 묶어서
-- ─────────────────────────────────────────────
create or replace function dust_agg(p_device text, p_from timestamptz, p_to timestamptz, p_bucket text)
returns table (
  bucket timestamptz, cnt bigint,
  pm1_0 numeric, pm2_5 numeric, pm10 numeric, temp numeric, humid numeric
)
language sql stable
as $$
  select
    date_bin(p_bucket::interval, measured_at, timestamptz '2000-01-01') as bucket,
    count(*),
    round(avg(pm1_0)::numeric, 1), round(avg(pm2_5)::numeric, 1), round(avg(pm10)::numeric, 1),
    round(avg(temp)::numeric, 1),  round(avg(humid)::numeric, 1)
  from dust_measurements
  where device_id = p_device and measured_at >= p_from and measured_at < p_to
  group by 1 order by 1;
$$;
grant execute on function dust_agg(text, timestamptz, timestamptz, text) to anon;
