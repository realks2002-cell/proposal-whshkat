"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Store, Boxes, PieChart, CalendarClock, Search, Download, Inbox, ArrowRight,
} from "lucide-react";
import { DemoTopBar, SelectInput, Badge } from "@/components/demo/ui";
import { DetailModal } from "@/components/demo/detail-modal";
import { loadSubmissions } from "@/lib/demo/storage";
import { exportSubmissions } from "@/lib/demo/excel";
import type { Submission } from "@/lib/demo/types";

function fmtDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("ko-KR");
}

export default function AdminPage() {
  const [subs, setSubs] = useState<Submission[] | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"전체" | "직영" | "가맹">("전체");
  const [selected, setSelected] = useState<Submission | null>(null);

  useEffect(() => {
    setSubs(loadSubmissions());
  }, []);

  const list = subs ?? [];

  const kpi = useMemo(() => {
    const stores = list.length;
    const products = list.reduce((a, s) => a + s.products.length, 0);
    const direct = list.filter((s) => s.store.ownership === "직영").length;
    const franchise = stores - direct;
    const latest = list.reduce<string>((a, s) => (s.submittedAt > a ? s.submittedAt : a), "");
    return { stores, products, direct, franchise, latest };
  }, [list]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list
      .filter((s) => (filter === "전체" ? true : s.store.ownership === filter))
      .filter((s) =>
        q
          ? s.store.storeName.toLowerCase().includes(q) || s.store.bizNo.toLowerCase().includes(q)
          : true,
      );
  }, [list, query, filter]);

  return (
    <div className="min-h-svh bg-bg">
      <DemoTopBar active="admin" />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-ink">관리자 대시보드</h1>
            <p className="mt-1.5 text-sm text-muted">제출된 가맹점 정보를 통합 조회하고 엑셀로 추출합니다.</p>
          </div>
          <button
            onClick={() => exportSubmissions(filtered, `가맹점_식자재_통합_${new Date().toISOString().slice(0, 10)}.xlsx`)}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-2 rounded-[5px] bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            전체 엑셀 다운로드
          </button>
        </div>

        {/* KPI */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <KpiCard icon={Store} label="총 제출 매장수" value={`${kpi.stores}개`} />
          <KpiCard icon={Boxes} label="총 상품수" value={`${kpi.products}개`} />
          <KpiCard icon={PieChart} label="직영 · 가맹" value={`${kpi.direct} · ${kpi.franchise}`} />
          <KpiCard icon={CalendarClock} label="최근 제출일" value={kpi.latest ? fmtDate(kpi.latest) : "—"} />
        </div>

        {/* 검색/필터 */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="매장명 · 사업자번호 검색"
              className="h-9 w-full rounded-[5px] border border-line bg-surface pl-8 pr-3 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="w-32">
            <SelectInput value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)}>
              <option value="전체">전체</option>
              <option value="직영">직영</option>
              <option value="가맹">가맹</option>
            </SelectInput>
          </div>
          <span className="text-sm text-muted">{filtered.length}개 매장</span>
        </div>

        {/* 테이블 */}
        <div className="mt-4 overflow-x-auto rounded-[5px] border border-line bg-surface">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-soft text-left text-xs text-muted">
              <tr>
                <th className="px-4 py-2.5 font-medium">매장명</th>
                <th className="px-4 py-2.5 font-medium">직영여부</th>
                <th className="px-4 py-2.5 font-medium">사업자번호</th>
                <th className="px-4 py-2.5 font-medium">대표자</th>
                <th className="px-4 py-2.5 text-right font-medium">상품수</th>
                <th className="px-4 py-2.5 font-medium">제출일</th>
                <th className="px-4 py-2.5 font-medium" />
              </tr>
            </thead>
            <tbody>
              {subs === null && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-muted">불러오는 중…</td></tr>
              )}
              {subs !== null && filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <Inbox className="mx-auto h-8 w-8 text-muted/50" />
                    <p className="mt-2 text-sm text-muted">
                      {list.length === 0 ? "아직 제출된 매장이 없습니다." : "조건에 맞는 매장이 없습니다."}
                    </p>
                    {list.length === 0 && (
                      <Link href="/franchise-data-2867a7/demo/submit" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                        정보 입력하러 가기 <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </td>
                </tr>
              )}
              {filtered.map((s) => (
                <tr
                  key={s.id}
                  onClick={() => setSelected(s)}
                  className="cursor-pointer border-t border-line transition-colors hover:bg-soft/60"
                >
                  <td className="px-4 py-3 font-medium text-ink">{s.store.storeName}</td>
                  <td className="px-4 py-3">
                    <Badge tone={s.store.ownership === "직영" ? "accent" : "primary"}>{s.store.ownership}</Badge>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">{s.store.bizNo}</td>
                  <td className="px-4 py-3 text-ink">{s.store.ceo}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink">{s.products.length}</td>
                  <td className="px-4 py-3 text-muted">{fmtDate(s.submittedAt)}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        exportSubmissions([s], `${s.store.storeName}_식자재.xlsx`);
                      }}
                      className="inline-flex items-center gap-1 rounded-[5px] border border-line bg-surface px-2.5 py-1 text-xs text-ink transition-colors hover:bg-soft"
                    >
                      <Download className="h-3.5 w-3.5" />
                      엑셀
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {selected && (
        <DetailModal
          sub={selected}
          onClose={() => setSelected(null)}
          onExport={() => exportSubmissions([selected], `${selected.store.storeName}_식자재.xlsx`)}
        />
      )}
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[5px] border border-line bg-surface p-4">
      <div className="flex items-center gap-2 text-muted">
        <Icon className="h-4 w-4" />
        <span className="text-xs">{label}</span>
      </div>
      <p className="mt-2 text-xl font-bold tabular-nums text-ink">{value}</p>
    </div>
  );
}
