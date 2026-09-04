-- 장치 1대 등록 (스키마 실행 후 이어서 실행)
-- 인증키는 원하는 값으로 바꾸세요. 수집기 config.ini 의 key 와 같아야 합니다.
insert into dust_devices (id, name, site, key_hash, interval_s)
values (
  'RD-001',
  '테스트 장치 1호',
  '사무실',
  encode(sha256('dust-key-001'::bytea), 'hex'),
  10
)
on conflict (id) do update
  set name = excluded.name, site = excluded.site, key_hash = excluded.key_hash;

select id, name, site, interval_s, created_at from dust_devices;
