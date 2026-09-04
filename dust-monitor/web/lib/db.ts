import { createClient } from "@supabase/supabase-js";

export const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { auth: { persistSession: false } },
);

export const DEVICE = process.env.NEXT_PUBLIC_DEVICE_ID ?? "RD-001";

export type Row = {
  device_id: string; measured_at: string; received_at: string;
  pm1_0: number | null; pm2_5: number | null; pm10: number | null;
  temp: number | null; humid: number | null;
  n0_3: number | null; n0_5: number | null; n1_0: number | null;
  n2_5: number | null; n5_0: number | null; n10: number | null;
};

export type Device = {
  id: string; name: string; site: string | null;
  interval_s: number; last_seen: string | null;
};

export type Bucket = { bucket: string; cnt: number; pm1_0: number; pm2_5: number; pm10: number; temp: number; humid: number };

/** 한국 기준 등급 */
export const GRADE = {
  pm2_5: [15, 35, 75],
  pm10: [30, 80, 150],
} as const;

export function grade(v: number | null, kind: keyof typeof GRADE) {
  if (v == null) return { label: "—", tone: "muted" as const };
  const [a, b, c] = GRADE[kind];
  if (v <= a) return { label: "좋음", tone: "good" as const };
  if (v <= b) return { label: "보통", tone: "normal" as const };
  if (v <= c) return { label: "나쁨", tone: "bad" as const };
  return { label: "매우나쁨", tone: "worst" as const };
}

export async function devices(): Promise<Device[]> {
  const { data, error } = await sb.from("dust_devices")
    .select("id,name,site,interval_s,last_seen").order("id");
  if (error) throw error;
  return data ?? [];
}

export async function latest(device: string, limit = 60): Promise<Row[]> {
  const { data, error } = await sb.from("dust_measurements")
    .select("*").eq("device_id", device)
    .order("measured_at", { ascending: false }).limit(limit);
  if (error) throw error;
  return (data ?? []).reverse();
}

export async function rows(
  device: string, from: string, to: string, limit: number, offset: number,
): Promise<{ list: Row[]; total: number }> {
  const { data, error, count } = await sb.from("dust_measurements")
    .select("*", { count: "exact" })
    .eq("device_id", device).gte("measured_at", from).lt("measured_at", to)
    .order("measured_at", { ascending: false })
    .range(offset, offset + limit - 1);
  if (error) throw error;
  return { list: data ?? [], total: count ?? 0 };
}

export async function agg(device: string, from: string, to: string, bucket: string): Promise<Bucket[]> {
  const { data, error } = await sb.rpc("dust_agg", {
    p_device: device, p_from: from, p_to: to, p_bucket: bucket,
  });
  if (error) throw error;
  return data ?? [];
}

/** 결측 계산 — 기대 건수 대비 실제 건수 */
export function missing(cnt: number, from: Date, to: Date, intervalS: number) {
  const expect = Math.floor((to.getTime() - from.getTime()) / 1000 / intervalS);
  return { expect, miss: Math.max(0, expect - cnt), rate: expect ? cnt / expect : 0 };
}

/** 특정 구간의 실제 저장 건수 (목록을 가져오지 않고 개수만) */
export async function countRange(device: string, from: string, to: string): Promise<number> {
  const { count, error } = await sb.from("dust_measurements")
    .select("measured_at", { count: "exact", head: true })
    .eq("device_id", device).gte("measured_at", from).lt("measured_at", to);
  if (error) throw error;
  return count ?? 0;
}
