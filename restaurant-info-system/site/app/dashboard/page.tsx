import Link from "next/link";
import {
  FilePlus2,
  AlertTriangle,
  Flame,
  CheckCircle2,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import { AdminShell, Topbar } from "@/components/admin-shell";
import { Badge, Card } from "@/components/ui";
import { INFO, importanceTone, statusTone } from "@/lib/data";

const KPI = [
  { label: "오늘 신규 등록", value: "7", sub: "어제 대비 +2", icon: FilePlus2, tone: "text-[#447d9b]" },
  { label: "미확인 정보", value: "23", sub: "확인 전 + 확인 중", icon: AlertTriangle, tone: "text-amber-600" },
  { label: "중요·긴급", value: "9", sub: "우선 처리 대상", icon: Flame, tone: "text-[#fe7743]" },
  { label: "이번 주 완료", value: "14", sub: "협업·검증 완료", icon: CheckCircle2, tone: "text-emerald-600" },
];

const CATEGORIES = [
  { name: "협업 후보", count: 42, pct: 33 },
  { name: "리스크 모니터링", count: 31, pct: 24 },
  { name: "콘텐츠 협업", count: 26, pct: 20 },
  { name: "지역 확장", count: 18, pct: 14 },
  { name: "기획 발굴", count: 11, pct: 9 },
];

const KEYWORDS = [
  { word: "오마카세", up: "+38%" },
  { word: "성수동", up: "+24%" },
  { word: "루프탑", up: "+19%" },
  { word: "노포", up: "+12%" },
];

export default function DashboardPage() {
  return (
    <AdminShell>
      <Topbar title="대시보드" desc="2026년 6월 18일 · 팀 정보 현황 한눈에 보기" />
      <div className="mx-auto w-full max-w-7xl space-y-5 p-6">
        {/* KPI */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {KPI.map((k) => {
            const Icon = k.icon;
            return (
              <Card key={k.label} className="p-4">
                <div className="flex items-start justify-between">
                  <span className="text-[12px] text-[#6b7280]">{k.label}</span>
                  <Icon className={`h-4 w-4 ${k.tone}`} />
                </div>
                <div className="mt-2 text-[28px] font-bold leading-none tracking-tight tabular-nums text-[#091413]">
                  {k.value}
                </div>
                <div className="mt-1.5 text-[11px] text-[#9ca3af]">{k.sub}</div>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* 최근 등록 */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between border-b border-[#d7d7d7] px-4 py-3">
              <h2 className="text-sm font-semibold text-[#091413]">최근 등록 정보</h2>
              <Link
                href="/info"
                className="flex items-center gap-1 text-[12px] font-medium text-[#447d9b] hover:underline"
              >
                전체 보기 <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-[#d7d7d7]">
              {INFO.slice(0, 5).map((item) => (
                <Link
                  key={item.id}
                  href={`/info/${item.id}`}
                  className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[#f5f5f5]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-medium text-[#091413]">
                      {item.title}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#6b7280]">
                      <span>{item.store}</span>
                      <span className="text-[#d7d7d7]">·</span>
                      <span>{item.region}</span>
                      <span className="text-[#d7d7d7]">·</span>
                      <span>{item.author}</span>
                    </div>
                  </div>
                  <Badge className={importanceTone[item.importance]}>
                    {item.importance}
                  </Badge>
                  <Badge className={statusTone[item.status]}>{item.status}</Badge>
                </Link>
              ))}
            </div>
          </Card>

          {/* 카테고리 + 키워드 */}
          <div className="space-y-4">
            <Card className="p-4">
              <h2 className="mb-3 text-sm font-semibold text-[#091413]">
                카테고리별 등록 현황
              </h2>
              <div className="space-y-2.5">
                {CATEGORIES.map((c) => (
                  <div key={c.name}>
                    <div className="mb-1 flex items-center justify-between text-[12px]">
                      <span className="text-[#091413]">{c.name}</span>
                      <span className="tabular-nums text-[#6b7280]">{c.count}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#f5f5f5]">
                      <div
                        className="h-full rounded-full bg-[#447d9b]"
                        style={{ width: `${c.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h2 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-[#091413]">
                <TrendingUp className="h-4 w-4 text-[#447d9b]" />
                키워드 증가 추세
              </h2>
              <div className="flex flex-wrap gap-2">
                {KEYWORDS.map((k) => (
                  <span
                    key={k.word}
                    className="inline-flex items-center gap-1 rounded-full border border-[#d7d7d7] bg-white px-2.5 py-1 text-[12px] text-[#091413]"
                  >
                    {k.word}
                    <span className="font-semibold text-emerald-600">{k.up}</span>
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-[#9ca3af]">
                * 추세·통계 고도화는 2차 범위 — 데모는 미리보기 형태입니다.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
