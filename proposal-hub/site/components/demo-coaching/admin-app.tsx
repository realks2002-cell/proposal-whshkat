"use client";

import { useMemo, useState } from "react";
import {
  Users,
  Target,
  ListChecks,
  Gauge,
  CalendarCheck,
  LayoutDashboard,
  FolderKanban,
  BarChart3,
  LineChart as LineChartIcon,
  ClipboardCheck,
  FileText,
  Download,
  RotateCcw,
  Lightbulb,
  Star,
  ArrowUp,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-coaching/store";
import { useToast } from "./toast";
import {
  Card,
  SectionTitle,
  SegmentDonut,
  HBarList,
  LineChart,
  Select,
  Button,
} from "./ui";
import {
  adminKpis,
  competencyClassBreakdown,
  goalTopByCompetency,
  indicatorTopByCompetency,
  liveTrend,
  goalsOf,
  coacheeProgress,
  latestCheckIn,
  checkedInThisWeek,
  CLASS_ORDER,
  CLASS_META,
} from "@/lib/demo-coaching/data";

const NAV = [
  { label: "대시보드", icon: LayoutDashboard, active: true },
  { label: "프로젝트", icon: FolderKanban },
  { label: "코칭목표 분석", icon: BarChart3 },
  { label: "행동지표 분석", icon: LineChartIcon },
  { label: "체크인 현황", icon: ClipboardCheck },
  { label: "리포트", icon: FileText },
];

export default function AdminApp() {
  const { state } = useDemo();
  const toast = useToast();
  const [projectFilter, setProjectFilter] = useState("all");

  const kpi = useMemo(() => adminKpis(state), [state]);
  const breakdown = useMemo(() => competencyClassBreakdown(state), [state]);
  const goalTop = useMemo(() => goalTopByCompetency(state), [state]);
  const indTop = useMemo(() => indicatorTopByCompetency(state), [state]);
  const trend = useMemo(() => liveTrend(state), [state]);

  const breakdownTotal =
    breakdown.대인 + breakdown.개인 + breakdown.사고 + breakdown.결과 || 1;

  const rows = useMemo(() => {
    return state.coachees
      .filter((c) => projectFilter === "all" || c.projectId === projectFilter)
      .map((c) => {
        const goals = goalsOf(state, c.id);
        const project = state.projects.find((p) => p.id === c.projectId);
        return {
          coachee: c,
          goalCount: goals.length,
          indCount: goals.reduce((s, g) => s + g.indicators.length, 0),
          progress: coacheeProgress(state, c.id),
          doneWeek: checkedInThisWeek(state, c.id),
          latest: latestCheckIn(state, c.id),
          projectName: project?.name ?? "-",
        };
      });
  }, [state, projectFilter]);

  const kpiCards = [
    { label: "전체 참여자", value: kpi.total, unit: "명", delta: "+2명", icon: Users, color: "#2563EB", bg: "#EFF4FF" },
    { label: "코칭목표 수", value: kpi.goalCount, unit: "개", delta: "+3개", icon: Target, color: "#0EA5E9", bg: "#E0F2FE" },
    { label: "행동지표 수", value: kpi.indCount, unit: "개", delta: "+7개", icon: ListChecks, color: "#0891B2", bg: "#ECFEFF" },
    { label: "평균 진행률", value: kpi.avgProgress, unit: "%", delta: "+5%p", icon: Gauge, color: "#B45309", bg: "#FFFBEB" },
    { label: "이번 주 체크인율", value: kpi.checkinRate, unit: "%", delta: "+8%p", icon: CalendarCheck, color: "#10B981", bg: "#ECFDF5" },
  ];

  const topClass = CLASS_ORDER.reduce((a, b) =>
    breakdown[a] >= breakdown[b] ? a : b,
  );
  const topClassPct = Math.round((breakdown[topClass] / breakdownTotal) * 100);

  const downloadCsv = () => {
    const header = [
      "이름",
      "그룹",
      "소속기업",
      "코칭목표수",
      "행동지표수",
      "진행률(%)",
      "이번주체크인",
      "최근체크인",
      "프로젝트",
    ];
    const body = rows.map((r) => [
      r.coachee.name,
      r.coachee.group,
      r.coachee.company,
      r.goalCount,
      r.indCount,
      r.progress,
      r.doneWeek ? "완료" : "미완료",
      r.latest?.createdAt ?? "-",
      r.projectName,
    ]);
    const csv = [header, ...body]
      .map((line) =>
        line
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "참여자별_목표입력현황.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast("참여자 현황을 CSV로 내려받았어요.");
  };

  return (
    <div className="mx-auto flex w-full max-w-[1360px] gap-0">
      {/* 사이드바 */}
      <aside className="hidden w-52 shrink-0 border-r border-line bg-surface lg:block">
        <nav className="sticky top-[6.5rem] space-y-1 p-3">
          {NAV.map((n) => {
            const Icon = n.icon;
            return (
              <button
                key={n.label}
                title={n.active ? undefined : "데모에서는 대시보드를 제공합니다"}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-sm font-medium transition-colors",
                  n.active
                    ? "bg-soft text-primary"
                    : "text-muted hover:bg-soft/60 hover:text-ink",
                )}
              >
                <Icon className="h-4 w-4" />
                {n.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* 본문 */}
      <div className="min-w-0 flex-1 px-4 py-5 lg:px-6">
        <div className="mb-4">
          <h2 className="text-xl font-bold tracking-tight text-ink">대시보드</h2>
          <p className="text-sm text-muted">
            전체 코칭 프로젝트 현황 · 데이터는 역할 화면의 입력과 실시간 연동됩니다.
          </p>
        </div>

        {/* KPI 5 */}
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {kpiCards.map((k) => {
            const Icon = k.icon;
            return (
              <Card key={k.label} className="p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-[9px]"
                    style={{ backgroundColor: k.bg, color: k.color }}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </div>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600">
                    <ArrowUp className="h-3 w-3" />
                    {k.delta}
                  </span>
                </div>
                <p className="text-[11px] text-muted">{k.label}</p>
                <p className="mt-0.5 text-[26px] font-bold leading-none tabular-nums text-ink">
                  {k.value}
                  <span className="ml-0.5 text-sm font-medium text-muted">{k.unit}</span>
                </p>
                <p className="mt-1 text-[10px] text-muted">지난주 대비</p>
              </Card>
            );
          })}
        </div>

        {/* 필터바 */}
        <Card className="mb-4 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <FilterItem label="프로젝트">
              <Select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="h-8 py-1 text-xs"
              >
                <option value="all">전체 프로젝트</option>
                {state.projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </Select>
            </FilterItem>
            <FilterItem label="그룹">
              <Select className="h-8 py-1 text-xs" defaultValue="all">
                <option value="all">전체 그룹</option>
                <option>영업1팀</option>
                <option>마케팅팀</option>
              </Select>
            </FilterItem>
            <FilterItem label="기간">
              <div className="flex h-8 items-center gap-1.5 rounded-[10px] border border-line bg-surface px-2.5 text-xs text-muted">
                <CalendarCheck className="h-3.5 w-3.5" />
                2024-05-20 ~ 2024-05-26
              </div>
            </FilterItem>
            <FilterItem label="역량분류">
              <Select className="h-8 py-1 text-xs" defaultValue="all">
                <option value="all">전체</option>
                {CLASS_ORDER.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </Select>
            </FilterItem>
            {projectFilter !== "all" && (
              <button
                onClick={() => setProjectFilter("all")}
                className="ml-auto flex h-8 items-center gap-1 rounded-[10px] border border-line px-2.5 text-xs text-muted hover:bg-soft hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" /> 필터 초기화
              </button>
            )}
          </div>
        </Card>

        {/* 본문 + 인사이트 */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_270px]">
          <div className="space-y-4">
            {/* 차트 3종 */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                <SectionTitle right={<span className="text-[11px] text-muted">단위: 개</span>}>
                  많이 설정한 코칭목표 (역량별)
                </SectionTitle>
                <HBarList data={goalTop} unit="개" />
              </Card>
              <Card>
                <SectionTitle right={<span className="text-[11px] text-muted">단위: 개</span>}>
                  많이 작성한 행동지표 (역량별)
                </SectionTitle>
                <HBarList data={indTop} unit="개" color="#2563EB" />
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* 역량 분류 도넛 */}
              <Card>
                <SectionTitle>역량 분류별 비중</SectionTitle>
                <div className="flex items-center gap-4">
                  <SegmentDonut
                    segments={CLASS_ORDER.map((cls) => ({
                      value: breakdown[cls],
                      color: CLASS_META[cls].color,
                      label: cls,
                    }))}
                    centerTop="전체"
                    centerBottom={`${breakdownTotal}건`}
                  />
                  <div className="flex-1 space-y-2">
                    {CLASS_ORDER.map((cls) => {
                      const pct = Math.round((breakdown[cls] / breakdownTotal) * 100);
                      return (
                        <div key={cls} className="flex items-center gap-2 text-xs">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: CLASS_META[cls].color }}
                          />
                          <span className="w-8 text-ink">{cls}</span>
                          <span className="ml-auto font-semibold tabular-nums text-ink">
                            {pct}%
                          </span>
                          <span className="w-8 text-right tabular-nums text-muted">
                            ({breakdown[cls]})
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Card>

              {/* 라인 추이 */}
              <Card>
                <SectionTitle>주간 체크인 및 실행 추이</SectionTitle>
                <LineChart
                  points={trend.map((t) => ({ label: t.label }))}
                  lines={[
                    {
                      key: "checkin",
                      name: "체크인율(%)",
                      color: "#2563EB",
                      values: trend.map((t) => t.checkinRate),
                    },
                    {
                      key: "progress",
                      name: "평균 진행률(%)",
                      color: "#10B981",
                      values: trend.map((t) => t.progressRate),
                    },
                  ]}
                />
              </Card>
            </div>

            {/* 참여자 테이블 */}
            <Card>
              <SectionTitle
                right={
                  <Button size="sm" variant="outline" onClick={downloadCsv}>
                    <Download className="h-4 w-4" /> 엑셀 다운로드
                  </Button>
                }
              >
                참여자별 목표 입력 현황
                <span className="ml-2 text-xs font-normal text-muted">
                  총 {rows.length}명
                </span>
              </SectionTitle>
              <div className="-mx-1 overflow-x-auto">
                <table className="w-full min-w-[680px] text-sm">
                  <thead>
                    <tr className="border-b border-line text-xs text-muted">
                      <th className="px-2 py-2 text-left font-medium">이름</th>
                      <th className="px-2 py-2 text-left font-medium">그룹</th>
                      <th className="px-2 py-2 text-right font-medium">코칭목표</th>
                      <th className="px-2 py-2 text-right font-medium">행동지표</th>
                      <th className="px-2 py-2 text-left font-medium">진행률</th>
                      <th className="px-2 py-2 text-center font-medium">이번주 체크인</th>
                      <th className="px-2 py-2 text-right font-medium">최근 체크인</th>
                      <th className="px-2 py-2 text-left font-medium">프로젝트</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr
                        key={r.coachee.id}
                        className="border-b border-line/60 last:border-0 hover:bg-soft/40"
                      >
                        <td className="px-2 py-2.5">
                          <span className="flex items-center gap-2">
                            <span
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                              style={{ backgroundColor: r.coachee.color }}
                            >
                              {r.coachee.name.slice(0, 1)}
                            </span>
                            <span className="font-medium text-ink">{r.coachee.name}</span>
                          </span>
                        </td>
                        <td className="px-2 py-2.5 text-muted">{r.coachee.group}</td>
                        <td className="px-2 py-2.5 text-right tabular-nums text-ink">
                          {r.goalCount}
                        </td>
                        <td className="px-2 py-2.5 text-right tabular-nums text-ink">
                          {r.indCount}
                        </td>
                        <td className="px-2 py-2.5">
                          <span className="flex items-center gap-2">
                            <span className="h-1.5 w-16 overflow-hidden rounded-full bg-soft">
                              <span
                                className="block h-full rounded-full bg-primary"
                                style={{ width: `${r.progress}%` }}
                              />
                            </span>
                            <span className="w-8 text-right text-xs tabular-nums text-ink">
                              {r.progress}%
                            </span>
                          </span>
                        </td>
                        <td className="px-2 py-2.5 text-center">
                          {r.doneWeek ? (
                            <span className="text-xs font-medium text-emerald-600">완료</span>
                          ) : (
                            <span className="text-xs font-medium text-amber-600">미완료</span>
                          )}
                        </td>
                        <td className="px-2 py-2.5 text-right tabular-nums text-muted">
                          {r.latest?.createdAt ?? "-"}
                        </td>
                        <td className="px-2 py-2.5 text-muted">{r.projectName}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* 인사이트 패널 */}
          <aside className="space-y-4">
            <Card>
              <div className="mb-2 flex items-center gap-1.5">
                <Lightbulb className="h-4 w-4 text-amber-500" />
                <h3 className="text-sm font-bold text-ink">주요 인사이트</h3>
              </div>
              <ul className="space-y-2.5 text-xs leading-relaxed text-muted">
                <li className="flex gap-1.5">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>
                    <b className="text-ink">{topClass}</b> 역량 목표가 전체의{" "}
                    <b className="text-ink">{topClassPct}%</b>로 가장 많아, 해당
                    역량 개발 니즈가 큽니다.
                  </span>
                </li>
                <li className="flex gap-1.5">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>
                    이번 주 체크인율은 <b className="text-ink">{kpi.checkinRate}%</b>
                    ({kpi.checkedIn}/{kpi.total}명)이며, 평균 진행률은{" "}
                    <b className="text-ink">{kpi.avgProgress}%</b>입니다.
                  </span>
                </li>
                <li className="flex gap-1.5">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>
                    코치 피드백 완료율은 <b className="text-ink">{kpi.feedbackRate}%</b>로,
                    미완료 체크인에 대한 피드백이 필요합니다.
                  </span>
                </li>
                <li className="flex gap-1.5">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>체크인율과 진행률이 지속적으로 상승 추세를 보이고 있습니다.</span>
                </li>
              </ul>
            </Card>

            <Card>
              <div className="mb-2 flex items-center gap-1.5">
                <Star className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-bold text-ink">추천 활용</h3>
              </div>
              <ul className="space-y-2.5 text-xs leading-relaxed text-muted">
                <li className="flex gap-1.5">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>{topClass} 역량 강화 프로그램을 우선 기획해 보세요.</span>
                </li>
                <li className="flex gap-1.5">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>피드백·경청 관련 실습형 워크숍을 추천합니다.</span>
                </li>
                <li className="flex gap-1.5">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <span>우수 사례를 공유하여 실행 확산을 유도하세요.</span>
                </li>
              </ul>
            </Card>

            <div className="flex items-start gap-2 rounded-[12px] bg-soft/60 p-3 text-[11px] leading-relaxed text-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              피코치의 체크인, 코치의 피드백, 목표 위저드 입력이 이 대시보드 수치에
              즉시 반영됩니다. 상단 역할을 전환해 확인해 보세요.
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function FilterItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs font-medium text-muted">{label}</span>
      {children}
    </div>
  );
}
