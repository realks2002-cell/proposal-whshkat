"use client";

import { useEffect, useRef, useState } from "react";
import {
  MapPin, Camera, Check, X, Minus, Loader2, Save, Send, Trash2, Smartphone, PenLine,
  Signal, Wifi, BatteryFull,
} from "lucide-react";
import { useToast } from "@/components/demo-sferp/toast";
import {
  SITES, WORKERS, CHECK_ITEMS, site, update, useDemo, TODAY,
  type CheckVal, type Report,
} from "@/components/demo-sferp/store";

type Draft = {
  siteId: string;
  type: "정기진단" | "위험성평가";
  worker: string;
  checks: { k: string; v: CheckVal }[];
  photos: string[];
  opinion: string;
  signWorker: string | null;
  signClient: string | null;
};

const DKEY = "safety-erp-draft-v1";

function blank(siteId: string, type: "정기진단" | "위험성평가"): Draft {
  return {
    siteId, type, worker: WORKERS[1],
    checks: CHECK_ITEMS[type].map((k) => ({ k, v: "적합" as CheckVal })),
    photos: [], opinion: "", signWorker: null, signClient: null,
  };
}

function SignPad({ value, onChange, label }: { value: string | null; onChange: (v: string | null) => void; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const pts = useRef<string>("");

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const { x, y } = pos(e);
    pts.current += `M${x.toFixed(1)} ${y.toFixed(1)}`;
    const ctx = ref.current!.getContext("2d")!;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const { x, y } = pos(e);
    pts.current += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
    const ctx = ref.current!.getContext("2d")!;
    ctx.lineTo(x, y);
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#0F172A";
    ctx.stroke();
  };

  const end = () => {
    if (!drawing.current) return;
    drawing.current = false;
    onChange(pts.current);
  };

  const clear = () => {
    const c = ref.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    pts.current = "";
    onChange(null);
  };

  return (
    <div className="rounded-[5px] border border-[#E2E8F0] bg-white p-2.5">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1 text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">
          <PenLine className="h-3 w-3" /> {label}
        </p>
        <button onClick={clear} className="flex items-center gap-1 rounded-[5px] px-1.5 py-0.5 text-[10px] text-[#94A3B8] hover:bg-[#F8FAFC]">
          <Trash2 className="h-3 w-3" /> 지우기
        </button>
      </div>
      <canvas
        ref={ref} width={520} height={110}
        onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerLeave={end}
        className="mt-1.5 h-[88px] w-full cursor-crosshair touch-none rounded-[5px] bg-[#F8FAFC]"
      />
      <p className="mt-1 text-center text-[10px] text-[#94A3B8]">
        {value ? "서명이 입력되었습니다" : "이 영역에 마우스나 손가락으로 서명하세요"}
      </p>
    </div>
  );
}

const VALS: { v: CheckVal; icon: typeof Check; cls: string }[] = [
  { v: "적합", icon: Check, cls: "bg-emerald-50 text-emerald-700 border-emerald-300" },
  { v: "부적합", icon: X, cls: "bg-red-50 text-red-700 border-red-300" },
  { v: "해당없음", icon: Minus, cls: "bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0]" },
];

export default function Field() {
  const toast = useToast();
  const { reports } = useDemo();
  const [d, setD] = useState<Draft>(() => blank("S2", "정기진단"));
  const [gps, setGps] = useState<{ ok: boolean; dist: number } | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // 임시저장 복원
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DKEY);
      if (raw) { setD(JSON.parse(raw)); setSaved("복원됨"); }
    } catch { /* 무시 */ }
    setHydrated(true);
  }, []);

  // 위치 확인 (데모: 사업장별 고정 거리)
  useEffect(() => {
    setGps(null);
    const dist = d.siteId === "S3" ? 1840 : 40 + (d.siteId.charCodeAt(1) % 7) * 11;
    const t = setTimeout(() => setGps({ ok: dist <= 500, dist }), 900);
    return () => clearTimeout(t);
  }, [d.siteId]);

  // 자동 임시저장
  useEffect(() => {
    if (!hydrated) return;
    const t = setTimeout(() => {
      localStorage.setItem(DKEY, JSON.stringify(d));
      setSaved(new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    }, 700);
    return () => clearTimeout(t);
  }, [d, hydrated]);

  const s = site(d.siteId);
  const bad = d.checks.filter((c) => c.v === "부적합").length;
  const ready = d.signWorker && d.signClient;

  const setType = (type: "정기진단" | "위험성평가") =>
    setD((p) => ({ ...p, type, checks: CHECK_ITEMS[type].map((k) => ({ k, v: "적합" as CheckVal })) }));

  const submit = () => {
    if (!ready) { toast("서명이 완료되어야 제출할 수 있습니다."); return; }
    const seq = 44 + reports.filter((r) => r.id.startsWith("R-2408")).length - 6;
    const rep: Report = {
      id: `R-2408-00${seq}`,
      siteId: d.siteId, type: d.type, worker: d.worker, date: TODAY,
      status: "승인대기", gps,
      checks: d.checks, photos: d.photos, opinion: d.opinion,
      signWorker: d.signWorker, signClient: d.signClient,
      submittedAt: `${TODAY} ${new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}`,
    };
    update((st) => ({ ...st, reports: [rep, ...st.reports] }));
    localStorage.removeItem(DKEY);
    setD(blank(d.siteId, d.type));
    setSaved(null);
    toast(`${s.name} 보고서를 제출했습니다. 승인 대기로 넘어갔습니다.`);
  };

  return (
    <div className="flex justify-center bg-[#F8FAFC] p-5">
      <div className="w-full max-w-[392px]">
        <div className="mb-3 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#334155]">
            <Smartphone className="h-3.5 w-3.5" /> 현장 직원 화면
          </p>
          {saved && (
            <span className="flex items-center gap-1 rounded-[5px] bg-white px-2 py-1 text-[10px] text-[#64748B] shadow-sm">
              <Save className="h-3 w-3 text-emerald-600" /> 임시저장 {saved}
            </span>
          )}
        </div>

        {/* 모바일 프레임 */}
        <div className="overflow-hidden rounded-[34px] border-[9px] border-[#1B1B1F] bg-[#1B1B1F] shadow-2xl">
          {/* 상태바 + 노치 */}
          <div className="relative flex items-center justify-between bg-[#0F172A] px-5 pt-2 pb-1">
            <span className="text-[10px] font-semibold text-white/90 tabular-nums">9:41</span>
            <span className="absolute left-1/2 top-1.5 h-[18px] w-[86px] -translate-x-1/2 rounded-full bg-[#1B1B1F]" />
            <span className="flex items-center gap-1 text-white/90">
              <Signal className="h-3 w-3" /><Wifi className="h-3 w-3" /><BatteryFull className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="max-h-[calc(100svh-190px)] overflow-y-auto bg-white">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#0F172A] px-4 py-3">
            <p className="text-[14px] font-bold text-white">{d.type} 보고서</p>
            <div className="flex gap-1">
              {(["정기진단", "위험성평가"] as const).map((t) => (
                <button key={t} onClick={() => setType(t)}
                  className={`rounded-[5px] px-2 py-1 text-[10px] font-semibold ${d.type === t ? "bg-white text-[#0F172A]" : "bg-white/15 text-white/80"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4">
            {/* GPS */}
            <div className={`flex items-center gap-2 rounded-[5px] px-3 py-2 ${
              !gps ? "bg-[#F8FAFC]" : gps.ok ? "bg-emerald-50" : "bg-red-50"
            }`}>
              {!gps
                ? <><Loader2 className="h-3.5 w-3.5 animate-spin text-[#94A3B8]" /><span className="text-[11px] text-[#64748B]">위치 확인 중…</span></>
                : <>
                    <MapPin className={`h-3.5 w-3.5 ${gps.ok ? "text-emerald-600" : "text-red-600"}`} />
                    <span className={`text-[11px] font-semibold ${gps.ok ? "text-emerald-700" : "text-red-700"}`}>
                      {gps.ok ? `현장 확인됨 · 사업장 반경 ${gps.dist}m` : `현장 밖 작성 · 사업장에서 ${gps.dist.toLocaleString()}m`}
                    </span>
                  </>}
            </div>
            {gps && !gps.ok && (
              <p className="mt-1.5 text-[10px] leading-relaxed text-[#94A3B8]">
                저장은 막지 않되 관리자 화면에 <b className="text-[#334155]">현장 밖</b>으로 표시됩니다. (실내·지하 GPS 오차 대응)
              </p>
            )}

            {/* 사업장 선택 + 자동완성 */}
            <div className="mt-4">
              <p className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">사업장</p>
              <select value={d.siteId} onChange={(e) => setD((p) => ({ ...p, siteId: e.target.value }))}
                className="mt-1 h-9 w-full rounded-[5px] border border-[#E2E8F0] bg-white px-2.5 text-[13px] text-[#0F172A] outline-none focus:ring-2 focus:ring-[#1D4ED8]">
                {SITES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
              </select>
            </div>

            <div className="mt-3 space-y-2 rounded-[5px] bg-[#F8FAFC] p-3">
              {[
                { k: "소재지", v: s.address },
                { k: "담당자", v: s.manager },
                { k: "연락처", v: s.tel },
                { k: "고객사", v: s.client },
              ].map((f) => (
                <div key={f.k} className="flex items-baseline gap-2">
                  <span className="w-12 shrink-0 text-[10px] text-[#94A3B8]">{f.k}</span>
                  <span className="flex-1 text-[12px] text-[#0F172A]">{f.v}</span>
                  <span className="rounded-sm bg-[#1D4ED8]/12 px-1 text-[8px] font-semibold text-[#1E40AF]">자동</span>
                </div>
              ))}
            </div>
            <p className="mt-1.5 text-[10px] text-[#94A3B8]">사업장을 고르면 등록된 마스터 정보가 자동으로 채워집니다.</p>

            {/* 점검 항목 */}
            <div className="mt-5 flex items-center justify-between">
              <p className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">점검 항목 ({d.checks.length})</p>
              {bad > 0 && <span className="rounded-[5px] bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">부적합 {bad}건</span>}
            </div>
            <div className="mt-2 space-y-1.5">
              {d.checks.map((c, i) => (
                <div key={c.k} className="rounded-[5px] border border-[#E2E8F0] p-2">
                  <p className="text-[11px] leading-snug text-[#0F172A]">{c.k}</p>
                  <div className="mt-1.5 flex gap-1">
                    {VALS.map((o) => (
                      <button key={o.v}
                        onClick={() => setD((p) => ({ ...p, checks: p.checks.map((x, j) => j === i ? { ...x, v: o.v } : x) }))}
                        className={`flex flex-1 items-center justify-center gap-1 rounded-[5px] border py-1 text-[10px] font-semibold transition-colors ${
                          c.v === o.v ? o.cls : "border-[#E2E8F0] bg-white text-[#94A3B8]"
                        }`}>
                        <o.icon className="h-2.5 w-2.5" /> {o.v}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* 사진 */}
            <p className="mt-5 text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">현장 사진 ({d.photos.length})</p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {d.photos.map((p, i) => (
                <button key={p} onClick={() => setD((x) => ({ ...x, photos: x.photos.filter((_, j) => j !== i) }))}
                  className="group relative grid aspect-square place-items-center overflow-hidden rounded-[5px] bg-gradient-to-br from-[#E2E8F0] to-[#94A3B8]">
                  <Camera className="h-4 w-4 text-white/70" />
                  <span className="absolute inset-0 hidden place-items-center bg-black/45 group-hover:grid"><Trash2 className="h-3.5 w-3.5 text-white" /></span>
                </button>
              ))}
              <button onClick={() => setD((x) => ({ ...x, photos: [...x.photos, `p${Date.now()}`] }))}
                className="grid aspect-square place-items-center rounded-[5px] border border-dashed border-[#E2E8F0] text-[#94A3B8] hover:bg-[#F8FAFC]">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1.5 text-[10px] text-[#94A3B8]">촬영 즉시 자동으로 용량을 줄여 업로드합니다. (사진을 눌러 삭제)</p>

            {/* 의견 */}
            <p className="mt-5 text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">점검 의견</p>
            <textarea value={d.opinion} onChange={(e) => setD((p) => ({ ...p, opinion: e.target.value }))}
              rows={3} placeholder="지적 사항이나 조치 필요 내용을 적습니다."
              className="mt-1.5 w-full resize-none rounded-[5px] border border-[#E2E8F0] p-2.5 text-[12px] text-[#0F172A] outline-none placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#1D4ED8]" />

            {/* 서명 */}
            <div className="mt-4 space-y-2.5">
              <SignPad label="현장 직원 서명" value={d.signWorker} onChange={(v) => setD((p) => ({ ...p, signWorker: v }))} />
              <SignPad label="고객사 담당자 서명" value={d.signClient} onChange={(v) => setD((p) => ({ ...p, signClient: v }))} />
            </div>

            <button onClick={submit} disabled={!ready}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-[5px] py-2.5 text-[13px] font-semibold transition-colors ${
                ready ? "bg-[#1D4ED8] text-white hover:bg-[#1E40AF]" : "cursor-not-allowed bg-[#E2E8F0] text-[#94A3B8]"
              }`}>
              <Send className="h-3.5 w-3.5" /> 작성 완료 · 승인 요청
            </button>
            {!ready && <p className="mt-1.5 text-center text-[10px] text-[#94A3B8]">두 서명이 모두 입력되어야 제출됩니다.</p>}
          </div>
          </div>

          {/* 홈 인디케이터 */}
          <div className="flex justify-center bg-white py-2">
            <span className="h-[4px] w-[110px] rounded-full bg-[#E2E8F0]" />
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-[#94A3B8]">
          앱 설치 없이 휴대폰 브라우저에서 그대로 동작하는 화면입니다.
        </p>
      </div>
    </div>
  );
}
