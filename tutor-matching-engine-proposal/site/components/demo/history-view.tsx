"use client";

import { History, Check, X, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MatchRecord, Tutor } from "@/lib/demo/data";

function Kpi({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-[5px] border border-line bg-surface p-4">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-1 text-2xl font-black tabular-nums text-ink">{value}</div>
      {sub && <div className="text-xs text-muted">{sub}</div>}
    </div>
  );
}

function fmtTime(at: number) {
  const d = new Date(at);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export function HistoryView({
  history,
  tutors,
}: {
  history: MatchRecord[];
  tutors: Tutor[];
}) {
  const attempts = history.length;
  const accepted = history.filter((h) => h.accepted).length;
  const acceptRate = attempts > 0 ? Math.round((accepted / attempts) * 100) : 0;

  const loaded = [...tutors].sort((a, b) => b.load - a.load).slice(0, 8);
  const maxLoad = Math.max(1, ...tutors.map((t) => t.capacity));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-3">
        <Kpi label="총 매칭 시도" value={String(attempts)} sub={`수락 ${accepted} · 거절 ${attempts - accepted}`} />
        <Kpi label="수락률" value={`${acceptRate}%`} />
        <Kpi label="활성 강사" value={String(tutors.filter((t) => t.load > 0).length)} sub={`전체 ${tutors.length}명`} />
      </div>

      <div className="rounded-[5px] border border-line bg-surface p-5">
        <div className="mb-4 flex items-center gap-1.5 text-sm font-semibold text-ink">
          <BarChart3 className="h-4 w-4 text-primary" />
          강사별 배정 현황 (쏠림 모니터링)
        </div>
        <div className="space-y-2.5">
          {loaded.map((t) => {
            const full = t.load >= t.capacity;
            return (
              <div key={t.id} className="flex items-center gap-3">
                <span className="w-16 shrink-0 text-sm text-ink">{t.name}</span>
                <div className="h-4 flex-1 overflow-hidden rounded-[5px] bg-soft">
                  <div
                    className={cn(
                      "h-full rounded-[5px] transition-[width] duration-500",
                      full ? "bg-accent" : "bg-primary"
                    )}
                    style={{ width: `${(t.load / maxLoad) * 100}%` }}
                  />
                </div>
                <span className="w-12 shrink-0 text-right text-xs tabular-nums text-muted">
                  {t.load}/{t.capacity}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-[5px] border border-line bg-surface">
        <div className="flex items-center gap-1.5 border-b border-line px-5 py-3 text-sm font-semibold text-ink">
          <History className="h-4 w-4 text-primary" />
          매칭 이력
        </div>

        {history.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-muted">
            아직 확정된 매칭이 없습니다. 추천 결과에서 강사를 배정해 보세요.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs text-muted">
                  <th className="px-5 py-2.5 font-medium">시각</th>
                  <th className="px-3 py-2.5 font-medium">학생 조건</th>
                  <th className="px-3 py-2.5 font-medium">추천 1순위</th>
                  <th className="px-3 py-2.5 font-medium">확정 강사</th>
                  <th className="px-5 py-2.5 text-right font-medium">상태</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id} className="border-b border-line last:border-0">
                    <td className="whitespace-nowrap px-5 py-3 tabular-nums text-muted">
                      {fmtTime(h.at)}
                    </td>
                    <td className="px-3 py-3 text-ink">
                      <span>{h.region}</span>
                      <span className="mx-1 text-line">·</span>
                      <span>{h.level}</span>
                      <span className="mx-1 text-line">·</span>
                      <span className="text-muted">
                        {h.dropReason === "none" ? "이력없음" : h.dropReason}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted">{h.topName}</td>
                    <td className="px-3 py-3 font-medium text-ink">{h.tutorName}</td>
                    <td className="px-5 py-3 text-right">
                      {h.accepted ? (
                        <span className="inline-flex items-center gap-1 rounded-[5px] bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                          <Check className="h-3 w-3" />
                          수락
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-[5px] bg-soft px-2 py-0.5 text-xs font-medium text-muted">
                          <X className="h-3 w-3" />
                          {h.rejectReason ?? "거절"}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
