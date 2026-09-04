"use client";

import { useMemo, useState } from "react";
import {
  ASSETS, CORPS, CLASS_LABEL, CCY_DECIMALS, UNCLOSED,
  type Asset, type AssetClass,
} from "@/lib/demo/data";
import {
  accumAt, bookValueAt, startMonth, corpOf, monthlyDep,
  monthsBetween, totalMonths, depreciableBase, fmt,
} from "@/lib/demo/calc";
import { useDemo } from "@/lib/demo/store";
import { Panel, Badge, Button, StatusPill, Th, Td, Empty, Checkbox } from "@/components/demo/ui";
import { clsx } from "clsx";
import {
  Search, Boxes, Upload, Download, QrCode, Plus, Pencil, History,
  ChevronLeft, ChevronRight, CheckCircle2, AlertTriangle, Printer, Trash2, ArrowLeftRight,
  Factory, Monitor, Truck, Building2, AppWindow, ScrollText, Camera,
} from "lucide-react";

const CLASSES: AssetClass[] = ["machinery", "fixture", "vehicle", "building", "software", "rights"];
const PAGE_SIZE = 15;

/* ── 원장 표시에만 쓰는 결정론적 파생값 (자산 ID 해시 기반) ───────────── */
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = ((h ^ c.charCodeAt(0)) * 16777619) >>> 0; return h; };
const pick = <T,>(arr: T[], seed: number) => arr[seed % arr.length];

const EN_NAME: Record<AssetClass, string[]> = {
  machinery: ["High-Precision CNC Milling Machine", "Wafer Inspection Spectrometer", "SMT Assembly Line Conveyor", "Injection Molding Press 200T", "Laser Cutting System"],
  fixture: ["Cleanroom HVAC Air Filter Unit", "Legacy Server Rack Blade", "Optical Inspection Microscope", "Conference AV System", "Lab Workbench Set"],
  vehicle: ["Electric Forklift 3T", "Delivery Truck 5T", "Executive Sedan", "Employee Shuttle Bus"],
  building: ["HQ Office Tower", "Plant No.2 Building", "Distribution Warehouse", "R&D Center Annex"],
  software: ["ERP Platform License", "PLM System Suite", "MES Package License", "Security Solution Pack"],
  rights: ["Patent Right A-Series", "Trademark Portfolio B", "Utility Model C", "Design Right D"],
};
const SITE_BY_COUNTRY: Record<string, string[]> = {
  "United States": ["Austin Fab 2", "San Jose Lab", "Dallas Fab 1"],
  Taiwan: ["Hsinchu Fab", "Taipei R&D Center"],
  China: ["Suzhou Plant", "Shenzhen Line 3", "Qingdao Works"],
  Singapore: ["Jurong Hub", "Tuas Depot"],
  Japan: ["Osaka Depot", "Tokyo Office"],
  Czechia: ["Prague Works", "Brno Lab"],
};
const MAKERS: Record<AssetClass, string[]> = {
  machinery: ["DMG-MORI", "FANUC", "YASKAWA", "TRUMPF"], fixture: ["3M", "ZEISS", "DELL", "HP"],
  vehicle: ["TOYOTA", "HYUNDAI", "VOLVO"], building: ["DAEWOO E&C", "GS E&C"],
  software: ["SAP", "ORACLE", "SIEMENS"], rights: ["KIPO", "USPTO"],
};
const CLASS_ICON: Record<AssetClass, typeof Factory> = {
  machinery: Factory, fixture: Monitor, vehicle: Truck,
  building: Building2, software: AppWindow, rights: ScrollText,
};
const MANAGERS = ["David Vance", "Chen Wei", "Sarah Kim", "Petr Novák", "Nguyen Minh", "Kenji Sato", "Lisa Moreau"];
const CC = [
  { name: "웨이퍼 제조 1팀", code: "CC-1029" }, { name: "반도체 R&D 공정팀", code: "CC-2041" },
  { name: "물류 운영팀", code: "CC-3055" }, { name: "품질보증팀", code: "CC-4012" },
];

function derive(a: Asset) {
  const h = hash(a.id);
  const site = pick(SITE_BY_COUNTRY[corpOf(a.corp).country] ?? ["Main Plant"], h);
  return {
    en: `${pick(EN_NAME[a.cls], h)} #${(h % 9) + 1}`,
    site,
    maker: pick(MAKERS[a.cls], h >>> 3),
    sn: `SN-${(h % 90000) + 10000}`,
    manager: pick(MANAGERS, h >>> 5),
    survey: `${2025 + ((h >>> 7) % 2)}.${String(((h >>> 9) % 12) + 1).padStart(2, "0")}`,
    split: [70, 60, 100][h % 3],
    cc1: pick(CC, h >>> 11),
    cc2: pick(CC, (h >>> 11) + 1),
    photo: `/equipment/eq-${(h % 2) + 1}.jpg`,
  };
}

/* 대시보드 이상징후와 동일한 규칙 — 해당 법인의 기계장치는 정책 검증 대상 */
const needsReview = (a: Asset) => a.corp === UNCLOSED[0] && a.cls === "machinery";

export default function Assets() {
  const { period, notify } = useDemo();
  const [corp, setCorp] = useState("all");
  const [cls, setCls] = useState<"all" | AssetClass>("machinery");
  const [q, setQ] = useState("");
  const [selId, setSelId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [checked, setChecked] = useState<string[]>([]);

  const inPeriod = useMemo(() => ASSETS.filter((a) => a.acqDate.slice(0, 7) <= period), [period]);
  const byCorpAll = useMemo(() => (corp === "all" ? inPeriod : inPeriod.filter((a) => a.corp === corp)), [inPeriod, corp]);

  const list = useMemo(() => byCorpAll.filter((a) => {
    if (cls !== "all" && a.cls !== cls) return false;
    if (q && !`${a.no} ${a.name} ${derive(a).en}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [byCorpAll, cls, q]);

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const pg = Math.min(page, totalPages);
  const rows = list.slice((pg - 1) * PAGE_SIZE, pg * PAGE_SIZE);
  const sel = list.find((a) => a.id === selId) ?? rows[0] ?? null;

  const sumCost = useMemo(
    () => list.reduce((s, a) => s + a.cost * corpOf(a.corp).rateEnd, 0), [list]);
  const avgRemain = useMemo(() => {
    if (!list.length) return 0;
    const r = list.reduce((s, a) => {
      const n = totalMonths(a);
      return s + Math.max(0, n - (monthsBetween(startMonth(a), period) + 1));
    }, 0);
    return r / list.length;
  }, [list, period]);

  const reset = (fn: () => void) => { fn(); setPage(1); };

  return (
    <div className="space-y-3">
      {/* ── 페이지 헤더 ─────────────────────────────── */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[5px] bg-dark px-2 py-1 text-[10.5px] font-bold text-white">K-IFRS 1016</span>
            <h1 className="text-[20px] font-bold tracking-tight">고정자산 통합원장 및 상세 실사 관리</h1>
            <Badge tone="primary">Total {fmt(inPeriod.length)} Assets</Badge>
          </div>
          <p className="mt-1 text-[11.5px] text-muted">
            글로벌 {CORPS.length}개 해외법인 연결 고정자산 취득·상각 스케줄 및 K-IFRS 상각비 안분 검증
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Button size="sm" variant="outline" onClick={() => notify("엑셀 업로드 화면으로 이동합니다")}>
            <Upload className="h-3.5 w-3.5" /> 엑셀 대량 업로드 & 검증
          </Button>
          <Button size="sm" variant="outline" onClick={() => notify(`${fmt(list.length)}건을 엑셀로 내보냈습니다`)}>
            <Download className="h-3.5 w-3.5" /> 원장 엑셀 내보내기
          </Button>
          <Button size="sm" variant="outline" onClick={() => notify("라벨 출력 대기열에 추가했습니다")}>
            <QrCode className="h-3.5 w-3.5" /> 바코드/RFID 라벨 출력
          </Button>
          <Button size="sm" className="bg-dark hover:bg-dark/90" onClick={() => notify("신규 자산 등록 폼을 열었습니다")}>
            <Plus className="h-3.5 w-3.5" /> 신규 자산 등록
          </Button>
        </div>
      </div>

      {/* ── 검색 · 법인 필터 · 분류 탭 ────────────────── */}
      <Panel bodyClass="p-3 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => reset(() => setQ(e.target.value))}
              placeholder="자산코드 · 품명 · 모델명 검색"
              className="h-9 w-full rounded-[6px] border border-line bg-surface pl-8 pr-3 text-[12px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/30" />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-muted">연결법인</span>
            {[{ code: "all", name: "전체", n: inPeriod.length },
              ...["US-01", "CN-01", "JP-01", "CZ-01", "SG-01"].map((code) => {
                const c = CORPS.find((x) => x.code === code)!;
                return { code, name: `${c.name} ${code}`, n: inPeriod.filter((a) => a.corp === code).length };
              })]
              .map((c) => (
                <button key={c.code} onClick={() => reset(() => setCorp(c.code))}
                  className={clsx("press rounded-[5px] border px-2 py-1 text-[11px] font-semibold transition-colors",
                    corp === c.code ? "border-dark bg-dark text-white" : "border-line bg-surface text-muted-strong hover:border-primary-line hover:text-primary")}>
                  {c.name} <span className="tabular-nums opacity-70">({fmt(c.n)})</span>
                </button>
              ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {[{ k: "all" as const, label: "전체" }, ...CLASSES.map((c) => ({ k: c, label: CLASS_LABEL[c] }))].map((c) => {
              const n = c.k === "all" ? byCorpAll.length : byCorpAll.filter((a) => a.cls === c.k).length;
              const on = cls === c.k;
              return (
                <button key={c.k} onClick={() => reset(() => setCls(c.k))}
                  className={clsx("press rounded-[5px] px-2.5 py-1 text-[11.5px] font-semibold transition-colors",
                    on ? "bg-primary-soft text-primary" : "text-muted hover:bg-soft hover:text-ink")}>
                  {c.label} <span className="tabular-nums opacity-75">{fmt(n)}</span>
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1.5 text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              합산 취득가 <strong className="font-bold tabular-nums text-ink">₩{fmt(Math.round(sumCost))}</strong>
            </span>
            <span className="text-muted">
              평균 잔여내용연수 <strong className="font-bold tabular-nums text-ink">{avgRemain.toFixed(1)}개월</strong>
            </span>
          </div>
        </div>
      </Panel>

      {/* ── 마스터 · 디테일 ──────────────────────────── */}
      <div className="grid gap-3 xl:grid-cols-[1fr_400px]">
        <Panel
          title={`고정자산 마스터 레코드 ${corp === "all" ? "(전체)" : `(${corp})`}`}
          right={<span className="text-[11px] tabular-nums text-muted">
            {list.length ? `${(pg - 1) * PAGE_SIZE + 1}–${Math.min(pg * PAGE_SIZE, list.length)} of ${fmt(list.length)}` : "0건"}
          </span>}
          bodyClass="p-0"
        >
          {list.length === 0 ? (
            <Empty icon={<Boxes className="h-6 w-6" />} title="조건에 맞는 자산이 없습니다" desc="필터를 조정해 보세요." />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] border-collapse">
                  <thead>
                    <tr>
                      <Th className="w-9" />
                      <Th>자산코드 / 식별태그</Th><Th>품명 및 규격</Th>
                      <Th align="right">취득원가 (LOCAL / KRW)</Th>
                      <Th align="center">상각진행률</Th>
                      <Th align="right">장부가액 (NBV)</Th>
                      <Th align="center">상각상태</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((a) => {
                      const c = corpOf(a.corp);
                      const dec = CCY_DECIMALS[c.ccy];
                      const d = derive(a);
                      const n = totalMonths(a);
                      const el = Math.max(0, Math.min(n, monthsBetween(startMonth(a), period) + 1));
                      const pctv = (accumAt(a, period) / depreciableBase(a)) * 100;
                      const disposed = !!a.disposed && a.disposed.date.slice(0, 7) <= period;
                      const review = needsReview(a);
                      const on = sel?.id === a.id;
                      return (
                        <tr key={a.id} onClick={() => setSelId(a.id)}
                          className={clsx("cursor-pointer border-b border-line transition-colors last:border-0",
                            on ? "bg-primary-soft" : "hover:bg-soft/70")}>
                          <Td className="relative">
                            {on && <span className="absolute left-0 top-0 h-full w-[3px] bg-primary" />}
                            <Checkbox checked={checked.includes(a.id)} label={a.no}
                              onChange={() => setChecked((p) => p.includes(a.id) ? p.filter((x) => x !== a.id) : [...p, a.id])} />
                          </Td>
                          <Td>
                            <span className="block font-semibold text-primary">{a.no}</span>
                            <span className="block text-[10.5px] text-muted">{a.corp} · {d.site}</span>
                          </Td>
                          <Td>
                            <span className="block max-w-[190px] truncate font-semibold text-ink">{d.en}</span>
                            <span className="block text-[10.5px] text-muted">{CLASS_LABEL[a.cls]} / 정액법 {n}M</span>
                          </Td>
                          <Td align="right">
                            <span className="block font-semibold text-ink">{c.ccy} {fmt(a.cost, dec)}</span>
                            <span className="block text-[10.5px] text-muted">₩{fmt(Math.round(a.cost * c.rateEnd))}</span>
                          </Td>
                          <Td align="center">
                            <span className={clsx("mb-1 block text-[11px] font-bold tabular-nums",
                              pctv >= 99.9 ? "text-muted" : review ? "text-danger" : "text-primary")}>
                              {pctv.toFixed(1)}%
                            </span>
                            <span className="mx-auto block h-1.5 w-[76px] overflow-hidden rounded-full bg-soft-2">
                              <span className={clsx("bar-grow block h-full rounded-full",
                                pctv >= 99.9 ? "bg-muted" : review ? "bg-danger" : "bg-primary")}
                                style={{ width: `${Math.min(100, pctv)}%` }} />
                            </span>
                            <span className="mt-1 block text-[10px] tabular-nums text-muted">{el} / {n}M</span>
                          </Td>
                          <Td align="right">
                            <span className="block font-bold text-ink">{c.ccy} {fmt(bookValueAt(a, period), dec)}</span>
                            <span className="block text-[10.5px] text-muted">₩{fmt(Math.round(bookValueAt(a, period) * c.rateEnd))}</span>
                          </Td>
                          <Td align="center">
                            {disposed ? <StatusPill tone="wait">폐기 대기</StatusPill>
                              : review ? <StatusPill tone="warn"><AlertTriangle className="h-3 w-3" />정책 검증 필요</StatusPill>
                              : pctv >= 99.9 ? <StatusPill tone="wait">상각 완료</StatusPill>
                              : <StatusPill tone="closed">정상 상각 중</StatusPill>}
                          </Td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5">
                <span className="text-[11px] text-muted">
                  페이지당 행 <strong className="font-semibold text-ink">{PAGE_SIZE}개</strong>
                  {checked.length > 0 && <span className="ml-2 font-semibold text-primary">· {checked.length}건 선택됨</span>}
                </span>
                <div className="flex items-center gap-1">
                  <button disabled={pg <= 1} onClick={() => setPage(pg - 1)}
                    className="press grid h-7 w-7 place-items-center rounded-[5px] border border-line text-muted disabled:opacity-35 hover:enabled:bg-soft">
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  {Array.from({ length: Math.min(3, totalPages) }, (_, i) => i + 1).map((p) => (
                    <button key={p} onClick={() => setPage(p)}
                      className={clsx("press h-7 min-w-7 rounded-[5px] border px-1.5 text-[11px] font-bold tabular-nums",
                        p === pg ? "border-primary bg-primary text-white" : "border-line text-muted hover:bg-soft")}>
                      {p}
                    </button>
                  ))}
                  {totalPages > 3 && <><span className="px-1 text-[11px] text-muted">…</span>
                    <button onClick={() => setPage(totalPages)}
                      className="press h-7 min-w-7 rounded-[5px] border border-line px-1.5 text-[11px] font-bold tabular-nums text-muted hover:bg-soft">
                      {totalPages}
                    </button></>}
                  <button disabled={pg >= totalPages} onClick={() => setPage(pg + 1)}
                    className="press grid h-7 w-7 place-items-center rounded-[5px] border border-line text-muted disabled:opacity-35 hover:enabled:bg-soft">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </Panel>

        {sel && <Detail a={sel} period={period} notify={notify} />}
      </div>
    </div>
  );
}

/* ── 우측 상세 패널 ─────────────────────────────────── */
function Detail({ a, period, notify }: { a: Asset; period: string; notify: (m: string) => void }) {
  const c = corpOf(a.corp);
  const dec = CCY_DECIMALS[c.ccy];
  const d = derive(a);
  const s = startMonth(a);
  const n = totalMonths(a);
  const idx = monthsBetween(s, period);
  const el = Math.max(0, Math.min(n, idx + 1));
  const acc = accumAt(a, period);
  const nbv = bookValueAt(a, period);
  const pctv = (acc / depreciableBase(a)) * 100;
  const perMonth = monthlyDep(a, Math.min(idx, n - 1));
  const review = needsReview(a);
  const ClsIcon = CLASS_ICON[a.cls];

  const endDate = (() => {
    const t0 = new Date(Number(s.slice(0, 4)), Number(s.slice(5, 7)) - 1 + n - 1);
    return `${t0.getFullYear()}년 ${t0.getMonth() + 1}월`;
  })();

  const vouchers = Array.from({ length: 3 }, (_, k) => {
    const t0 = new Date(Number(period.slice(0, 4)), Number(period.slice(5, 7)) - 1 - k);
    const p = `${t0.getFullYear()}-${String(t0.getMonth() + 1).padStart(2, "0")}`;
    const i = idx - k;
    return { p, seq: el - k, dep: monthlyDep(a, i), nbv: a.cost - accumAt(a, p), no: `JV-${a.corp}-${p.replace("-", "")}-${(hash(a.id + p) % 9000) + 1000}` };
  }).filter((v) => v.seq > 0);

  const split = d.split;

  return (
    <Panel bodyClass="p-0" className="self-start">
      <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold text-primary">{a.no}</span>
          {review
            ? <StatusPill tone="warn"><AlertTriangle className="h-3 w-3" />정책 검증</StatusPill>
            : <StatusPill tone="closed">정상 상각중</StatusPill>}
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => notify("자산 정보 수정 폼을 열었습니다")} aria-label="수정"
            className="press grid h-6 w-6 place-items-center rounded-[5px] text-muted hover:bg-soft hover:text-ink">
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => notify("변경 이력을 조회했습니다")} aria-label="이력"
            className="press grid h-6 w-6 place-items-center rounded-[5px] text-muted hover:bg-soft hover:text-ink">
            <History className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-3 p-3.5">
        <div>
          <h2 className="text-[15px] font-bold leading-tight tracking-tight text-ink">{d.en}</h2>
          <p className="mt-0.5 text-[11px] text-muted">국문 품명: {a.name} · 정액법 {n}개월 ({CLASS_LABEL[a.cls]})</p>
        </div>

        <div
          className="relative overflow-hidden rounded-[6px] border border-line"
          style={{ aspectRatio: "16 / 9", background: "linear-gradient(155deg, #0051D5 0%, #6E9DEE 55%, #FFFFFF 100%)" }}
        >
          <ClsIcon className="absolute left-4 top-1/2 h-16 w-16 -translate-y-1/2 text-white/85" strokeWidth={1.2} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={d.photo}
            alt={`${d.en} 실사 사진`}
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink/70 to-transparent" />
          <div className="absolute bottom-2.5 right-3 text-right">
            <p className="text-[10px] font-bold text-white/85">{d.maker}</p>
            <p className="text-[11px] font-bold text-white">{d.sn}</p>
          </div>
          <span className="absolute bottom-2 left-2.5 flex items-center gap-1 rounded-[4px] bg-ink/70 px-1.5 py-0.5 text-[9.5px] font-bold text-white">
            <Camera className="h-2.5 w-2.5" /> 실사 {d.survey}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            ["설치 법인 · 사이트", `${a.corp} · ${d.site}`],
            ["관리 책임자", `${d.manager} (수석)`],
            ["제조사 · 일련번호", `${d.maker} · ${d.sn}`],
            ["취득일자", a.acqDate],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-[9.5px] font-semibold text-muted">{k}</p>
              <p className="mt-0.5 truncate text-[11.5px] font-semibold text-ink">{v}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {[
            { k: `취득원가 (${c.ccy})`, v: fmt(a.cost, dec), sub: `₩${fmt(Math.round(a.cost * c.rateEnd))}`, tone: "ink" },
            { k: "감가상각누계액", v: fmt(acc, dec), sub: `${el}개월 누적 (${pctv.toFixed(1)}%)`, tone: "primary" },
            { k: "기말 장부가액", v: fmt(nbv, dec), sub: `₩${fmt(Math.round(nbv * c.rateEnd))}`, tone: "ink" },
          ].map((x) => (
            <div key={x.k} className="rounded-[6px] border border-line bg-soft/60 p-2">
              <p className="text-[9.5px] font-semibold text-muted">{x.k}</p>
              <p className={clsx("mt-1 text-[14px] font-bold leading-none tabular-nums",
                x.tone === "primary" ? "text-primary" : "text-ink")}>{x.v}</p>
              <p className="mt-1 text-[9.5px] tabular-nums text-muted">{x.sub}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[6px] border border-line p-2.5">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11.5px] font-bold text-ink">회계 상각 규칙 &amp; 월 상각액</p>
            <span className="text-[10px] font-semibold text-muted">
              정액법(SLM) · 잔존가 {((a.residual / a.cost) * 100).toFixed(0)}%
            </span>
          </div>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-[10.5px] text-muted">내용연수 {n}개월 (총 {a.life}년)</span>
            <span className="text-[11.5px] font-bold tabular-nums text-ink">
              월 상각비 {c.ccy} {fmt(perMonth, dec)}
              <span className="ml-1 text-[10px] font-semibold text-muted">(₩{fmt(Math.round(perMonth * c.rateEnd))})</span>
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-soft-2">
            <div className={clsx("bar-grow h-full rounded-full", review ? "bg-danger" : "bg-primary")}
              style={{ width: `${Math.min(100, pctv)}%` }} />
          </div>
          <div className="mt-1.5 flex justify-between text-[9.5px] tabular-nums text-muted">
            <span>취득 {a.acqDate.slice(0, 7).replace("-", "년 ")}월</span>
            <span>경과 {el}개월 · 잔여 {Math.max(0, n - el)}개월</span>
            <span>만기 {endDate}</span>
          </div>
        </div>

        <div className="rounded-[6px] border border-line p-2.5">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11.5px] font-bold text-ink">관리부서 안분 배부율</p>
            <span className="flex items-center gap-1 text-[10px] font-bold text-success">
              <CheckCircle2 className="h-3 w-3" /> 100.0% 정합성 검증 Pass
            </span>
          </div>
          <ul className="space-y-1.5">
            {[{ cc: d.cc1, r: split }, ...(split < 100 ? [{ cc: d.cc2, r: 100 - split }] : [])].map((x) => (
              <li key={x.cc.code} className="flex items-center gap-2 text-[11px]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span className="truncate font-semibold text-ink">{x.cc.name}</span>
                <span className="text-muted">({x.cc.code})</span>
                <span className="ml-auto shrink-0 tabular-nums text-muted">
                  월 {c.ccy} {fmt(Math.round(perMonth * (x.r / 100)), dec)}
                </span>
                <span className="w-11 shrink-0 text-right font-bold tabular-nums text-ink">{x.r.toFixed(1)}%</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <p className="text-[11.5px] font-bold text-ink">감가상각 회계전표 기표 이력 <span className="font-normal text-muted">(최근 {vouchers.length}회차)</span></p>
            <button onClick={() => notify(`전체 ${el}회차 전표를 조회했습니다`)}
              className="press text-[10.5px] font-bold text-primary hover:underline">전체 {el}회차 조회</button>
          </div>
          <div className="overflow-hidden rounded-[6px] border border-line">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <Th className="!px-2 !py-1.5 !text-[9.5px]">결산월</Th>
                  <Th className="!px-2 !py-1.5 !text-[9.5px]">전표번호</Th>
                  <Th align="right" className="!px-2 !py-1.5 !text-[9.5px]">월 상각액</Th>
                  <Th align="center" className="!px-2 !py-1.5 !text-[9.5px]">ERP 전송</Th>
                </tr>
              </thead>
              <tbody>
                {vouchers.map((v) => (
                  <tr key={v.p} className="border-b border-line last:border-0">
                    <Td className="!px-2 !py-1.5 !text-[10.5px] tabular-nums">{v.p} <span className="text-muted">({v.seq}회)</span></Td>
                    <Td className="!px-2 !py-1.5 !text-[10.5px]"><span className="font-semibold text-primary">{v.no}</span></Td>
                    <Td align="right" className="!px-2 !py-1.5 !text-[10.5px]">{fmt(v.dep, dec)}</Td>
                    <Td align="center" className="!px-2 !py-1.5">
                      <span className="rounded-[4px] bg-primary-soft px-1.5 py-0.5 text-[9.5px] font-bold text-primary">확정완료</span>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5">
          <button onClick={() => notify("자산 손상·폐기 조치 화면을 열었습니다")}
            className="press flex items-center gap-1 text-[11px] font-bold text-danger hover:underline">
            <Trash2 className="h-3.5 w-3.5" /> 자산 손상/폐기 조치
          </button>
          <div className="flex items-center gap-1.5">
            <Button size="xs" variant="outline" onClick={() => notify("이동·관리처 변경 폼을 열었습니다")}>
              <ArrowLeftRight className="h-3 w-3" /> 이동/관리처 변경
            </Button>
            <Button size="xs" className="bg-dark hover:bg-dark/90" onClick={() => notify("K-IFRS 상각표를 출력했습니다")}>
              <Printer className="h-3 w-3" /> K-IFRS 상각표 인쇄
            </Button>
          </div>
        </div>
      </div>
    </Panel>
  );
}
