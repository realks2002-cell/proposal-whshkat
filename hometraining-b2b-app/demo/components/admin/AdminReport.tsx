"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownUp, Download, TrendingUp, UserCheck, Users, Target,
} from "lucide-react";
import {
  DEPT_STATS, EMPLOYEES, GROUPS, INVITE_CODES, WEEKLY_TARGETS, WEEK_STATS,
  achievementRate, avatarUrl, type Employee,
} from "@/lib/data";
import Avatar from "@/components/Avatar";

const GROUP_FACTOR: Record<string, { members: number; joinFactor: number; rateOffset: number }> = {
  hyundai: { members: 700, joinFactor: 1, rateOffset: 0 },
  daesung: { members: 240, joinFactor: 0.94, rateOffset: -6 },
  hanbit: { members: 180, joinFactor: 1.06, rateOffset: 4 },
};

type SortKey = "name" | "rate";

export default function AdminReport() {
  const [groupId, setGroupId] = useState("hyundai");
  const [weekIdx, setWeekIdx] = useState(2);
  const [dept, setDept] = useState("전체");
  const [joinFilter, setJoinFilter] = useState("전체");
  const [sortKey, setSortKey] = useState<SortKey>("rate");
  const [asc, setAsc] = useState(false);

  const group = GROUPS.find((g) => g.id === groupId)!;
  const f = GROUP_FACTOR[groupId];
  const week = WEEK_STATS[weekIdx];

  const joined = Math.round(week.joined * (f.members / 700) * f.joinFactor);
  const joinRate = (joined / f.members) * 100;
  const avgRate = Math.max(0, Math.min(100, week.rate + f.rateOffset));

  const scale = f.joinFactor;

  const deptRows = useMemo(
    () =>
      DEPT_STATS.map((d) => {
        const total = Math.max(4, Math.round(d.total * (f.members / 700)));
        const dj = Math.min(total, Math.round(d.joined * (f.members / 700) * scale));
        return { dept: d.dept, total, joined: dj, rate: Math.round((dj / total) * 100) };
      }).sort((a, b) => b.rate - a.rate),
    [f.members, scale],
  );

  const employees = useMemo(() => {
    const adjust = (e: Employee): Employee & { rate: number } => {
      const adj = {
        ...e,
        squat: Math.round(e.squat * scale),
        bridge: Math.round(e.bridge * scale),
        crunch: Math.round(e.crunch * scale),
        plankSec: Math.round(e.plankSec * scale),
      };
      return { ...adj, rate: achievementRate(adj) };
    };
    let rows = EMPLOYEES.map(adjust);
    if (dept !== "전체") rows = rows.filter((r) => r.dept === dept);
    if (joinFilter !== "전체")
      rows = rows.filter((r) => (joinFilter === "참여" ? r.joined : !r.joined));
    rows.sort((a, b) =>
      sortKey === "name"
        ? a.name.localeCompare(b.name, "ko")
        : a.rate - b.rate,
    );
    if (!asc) rows.reverse();
    return rows;
  }, [dept, joinFilter, sortKey, asc, scale]);

  const deptOptions = useMemo(
    () => ["전체", ...Array.from(new Set(EMPLOYEES.map((e) => e.dept)))],
    [],
  );

  const kpis = [
    { label: "등록 인원", value: `${f.members.toLocaleString()}`, unit: "명", Icon: Users, sub: `초대코드 ${groupId === "hyundai" ? "HN2601" : groupId === "daesung" ? "DS1180" : "HB0930"}` },
    { label: "이번 주 참여 인원", value: `${joined.toLocaleString()}`, unit: "명", Icon: UserCheck, sub: `${week.week} 기준` },
    { label: "참여율", value: joinRate.toFixed(1), unit: "%", Icon: Target, sub: `목표 70%` },
    { label: "평균 달성률", value: `${avgRate}`, unit: "%", Icon: TrendingUp, sub: "필수 4종 평균" },
  ];

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setAsc((v) => !v);
    else {
      setSortKey(key);
      setAsc(key === "name");
    }
  };

  const maxWeekRate = Math.max(...WEEK_STATS.map((w) => w.rate + f.rateOffset), 1);

  return (
    <div className="scope-admin min-h-full w-full rounded-token border border-line p-6 text-[13px]">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight text-ink">임직원 참여 리포트</h1>
          <p className="mt-1 text-[13px] text-muted">
            {group.company} · 4주 파일럿 · 2026.09.01 ~ 2026.09.28
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={groupId}
            onChange={(e) => setGroupId(e.target.value)}
            className="h-[34px] rounded-token border border-line bg-surface px-3 text-[13px] font-medium text-ink outline-none"
          >
            {GROUPS.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
          <button
            type="button"
            className="flex h-[34px] items-center gap-1.5 rounded-token bg-accent px-3 text-[13px] font-semibold text-accentfg transition-colors duration-150 hover:bg-accenthover"
          >
            <Download size={14} strokeWidth={2.2} />
            엑셀 내보내기
          </button>
        </div>
      </header>

      <div className="mt-4 inline-flex rounded-token border border-line bg-surface p-1">
        {WEEK_STATS.map((w, i) => (
          <button
            key={w.week}
            type="button"
            onClick={() => setWeekIdx(i)}
            className={`rounded-token px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
              weekIdx === i ? "bg-accent text-accentfg" : "text-muted hover:text-ink"
            }`}
          >
            {w.week}
          </button>
        ))}
      </div>

      <section className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map(({ label, value, unit, Icon, sub }) => (
          <div key={label} className="rounded-token border border-line bg-surface p-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-muted">{label}</span>
              <Icon size={15} className="text-accent" />
            </div>
            <p className="mt-2 text-[30px] font-bold leading-none tracking-tight text-ink">
              {value}
              <span className="ml-1 text-[14px] font-semibold text-muted">{unit}</span>
            </p>
            <p className="mt-2 text-[12px] text-muted">{sub}</p>
          </div>
        ))}
      </section>

      <section className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-token border border-line bg-surface p-4">
          <p className="text-[13px] font-semibold text-ink">부서별 참여율</p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {deptRows.map((d) => (
              <li key={d.dept} className="flex items-center gap-3">
                <span className="w-[76px] shrink-0 text-[12px] text-muted">{d.dept}</span>
                <div className="h-[16px] flex-1 overflow-hidden rounded-token bg-surface2">
                  <div
                    className="h-full rounded-token bg-accent transition-[width] duration-300 ease-out"
                    style={{ width: `${d.rate}%` }}
                  />
                </div>
                <span className="w-[74px] shrink-0 text-right text-[12px] tabular-nums text-ink">
                  <span className="font-semibold">{d.rate}%</span>
                  <span className="ml-1 text-muted">{d.joined}/{d.total}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-token border border-line bg-surface p-4">
          <p className="text-[13px] font-semibold text-ink">주차별 평균 달성률</p>
          <div className="mt-6 flex h-[168px] items-end gap-4">
            {WEEK_STATS.map((w, i) => {
              const r = Math.max(0, Math.min(100, w.rate + f.rateOffset));
              return (
                <button
                  key={w.week}
                  type="button"
                  onClick={() => setWeekIdx(i)}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <span className="text-[12px] font-semibold tabular-nums text-ink">{r}%</span>
                  <div className="flex h-[120px] w-full items-end">
                    <div
                      className={`w-full rounded-token transition-[height,background-color] duration-200 ease-out ${
                        i === weekIdx ? "bg-accent" : "bg-accentsoft"
                      }`}
                      style={{ height: `${(r / maxWeekRate) * 120}px` }}
                    />
                  </div>
                  <span className={`text-[12px] ${i === weekIdx ? "font-semibold text-ink" : "text-muted"}`}>
                    {w.week}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-3 rounded-token border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <p className="text-[13px] font-semibold text-ink">
            임직원 참여 현황
            <span className="ml-2 text-[12px] font-normal text-muted">{employees.length}명 표시</span>
          </p>
          <div className="flex items-center gap-2">
            <select
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              className="h-[30px] rounded-token border border-line bg-surface px-2 text-[12px] text-ink outline-none"
            >
              {deptOptions.map((d) => (
                <option key={d} value={d}>{d === "전체" ? "부서 전체" : d}</option>
              ))}
            </select>
            <select
              value={joinFilter}
              onChange={(e) => setJoinFilter(e.target.value)}
              className="h-[30px] rounded-token border border-line bg-surface px-2 text-[12px] text-ink outline-none"
            >
              <option value="전체">참여 전체</option>
              <option value="참여">참여</option>
              <option value="미참여">미참여</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-[12px]">
            <thead>
              <tr className="border-b border-line text-[11px] font-semibold tracking-wider text-muted">
                <th className="px-4 py-2.5 text-left">
                  <button type="button" onClick={() => toggleSort("name")} className="flex items-center gap-1">
                    이름 <ArrowDownUp size={11} />
                  </button>
                </th>
                <th className="px-3 py-2.5 text-left">부서</th>
                <th className="px-3 py-2.5 text-left">참여</th>
                <th className="px-3 py-2.5 text-right">스쿼트</th>
                <th className="px-3 py-2.5 text-right">브릿지</th>
                <th className="px-3 py-2.5 text-right">크런치</th>
                <th className="px-3 py-2.5 text-right">플랭크</th>
                <th className="px-4 py-2.5 text-right">
                  <button type="button" onClick={() => toggleSort("rate")} className="ml-auto flex items-center gap-1">
                    달성률 <ArrowDownUp size={11} />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {employees.map((e) => (
                <tr key={e.name} className="border-b border-line last:border-0 hover:bg-surface2">
                  <td className="px-4 py-2">
                    <span className="flex items-center gap-2">
                      <Avatar name={e.name} src={avatarUrl(e.name, e.gender)} size={22} />
                      <span className="font-medium text-ink">{e.name}</span>
                    </span>
                  </td>
                  <td className="px-3 py-2 text-muted">{e.dept}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`inline-block rounded-token px-1.5 py-0.5 text-[11px] font-semibold ${
                        e.joined ? "bg-accentsoft text-accent" : "bg-surface2 text-muted"
                      }`}
                    >
                      {e.joined ? "참여" : "미참여"}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-muted">
                    {e.squat}/{WEEKLY_TARGETS.squat}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-muted">
                    {e.bridge}/{WEEKLY_TARGETS.bridge}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-muted">
                    {e.crunch}/{WEEKLY_TARGETS.crunch}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-muted">
                    {Math.floor(e.plankSec / 60)}분/15분
                  </td>
                  <td className="px-4 py-2">
                    <span className="flex items-center justify-end gap-2">
                      <span className="h-[6px] w-[52px] overflow-hidden rounded-token bg-surface2">
                        <span
                          className="block h-full rounded-token bg-accent"
                          style={{ width: `${e.rate}%` }}
                        />
                      </span>
                      <span className="w-[32px] text-right font-semibold tabular-nums text-ink">
                        {e.rate}%
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-3 rounded-token border border-line bg-surface">
        <div className="border-b border-line px-4 py-3">
          <p className="text-[13px] font-semibold text-ink">초대코드 관리</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-[12px]">
            <thead>
              <tr className="border-b border-line text-[11px] font-semibold tracking-wider text-muted">
                <th className="px-4 py-2.5 text-left">코드</th>
                <th className="px-3 py-2.5 text-left">그룹명</th>
                <th className="px-3 py-2.5 text-left">유효기간</th>
                <th className="px-3 py-2.5 text-right">사용 인원</th>
                <th className="px-4 py-2.5 text-right">상태</th>
              </tr>
            </thead>
            <tbody>
              {INVITE_CODES.map((c) => (
                <tr key={c.code} className="border-b border-line last:border-0 hover:bg-surface2">
                  <td className="px-4 py-2.5 font-semibold tracking-wider text-ink">{c.code}</td>
                  <td className="px-3 py-2.5 text-muted">{c.group}</td>
                  <td className="px-3 py-2.5 tabular-nums text-muted">
                    {c.validFrom} ~ {c.validTo}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-ink">
                    {c.used.toLocaleString()} / {c.quota.toLocaleString()}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <span
                      className={`inline-block rounded-token px-1.5 py-0.5 text-[11px] font-semibold ${
                        c.status === "active"
                          ? "bg-accentsoft text-accent"
                          : c.status === "scheduled"
                            ? "bg-surface2 text-muted"
                            : "bg-surface2 text-danger"
                      }`}
                    >
                      {c.status === "active" ? "사용중" : c.status === "scheduled" ? "예정" : "종료"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
