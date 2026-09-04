"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Users, Tags, Clock3, Megaphone, ScrollText, Gauge } from "lucide-react";
import { useStore } from "@/lib/store";
import { PageHead, Panel, Th, Td, Btn, Input, Select, Tag, Pill } from "@/components/ui";
import { manwon } from "@/lib/format";

export default function AdminPage() {
  const { db, setSettings, setRepLimit, toggleRep, setMediaSpend, toggleMedia, say } = useStore();
  const [spendEdit, setSpendEdit] = useState<Record<string, string>>({});

  return (
    <>
      <PageHead title="시스템 관리" sub="사용자 권한 · 상태값 · 오픈DB 자동전환 · 광고매체 · 변경이력" />

      <div className="mb-4 grid grid-cols-[1.55fr_1fr] gap-4">
        <Panel title="사용자 · 권한" sub="영업사원 / 팀장 / 관리자" icon={<Users className="h-3.5 w-3.5" />} bodyClass="p-0">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <Th>이름</Th>
                <Th>소속</Th>
                <Th>권한</Th>
                <Th>연락처</Th>
                <Th>입사일</Th>
                <Th className="text-right">일일 획득 제한</Th>
                <Th className="text-right">상태</Th>
              </tr>
            </thead>
            <tbody>
              {db.reps.map((r) => (
                <tr key={r.id} className={clsx("transition-colors hover:bg-soft", !r.active && "opacity-55")}>
                  <Td className="font-semibold">{r.name}</Td>
                  <Td className="text-muted-strong">{r.team}</Td>
                  <Td>
                    <Tag tone={r.role === "관리자" ? "danger" : r.role === "팀장" ? "primary" : "soft"}>{r.role}</Tag>
                  </Td>
                  <Td className="tnum text-muted">{r.phone}</Td>
                  <Td className="tnum text-muted">{r.joinedAt}</Td>
                  <Td className="text-right">
                    {r.role === "관리자" ? (
                      <span className="text-muted">-</span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Btn size="sm" variant="ghost" className="h-6 w-6 px-0" disabled={r.dailyLimit <= 0} onClick={() => setRepLimit(r.id, r.dailyLimit - 1)}>−</Btn>
                        <span className="tnum w-6 text-center font-bold">{r.dailyLimit}</span>
                        <Btn size="sm" variant="ghost" className="h-6 w-6 px-0" disabled={r.dailyLimit >= 20} onClick={() => setRepLimit(r.id, r.dailyLimit + 1)}>+</Btn>
                      </span>
                    )}
                  </Td>
                  <Td className="text-right">
                    <Btn size="sm" variant={r.active ? "outline" : "primary"} onClick={() => { toggleRep(r.id); say(`${r.name} 계정을 ${r.active ? "비활성화" : "활성화"}했습니다`); }}>
                      {r.active ? "활성" : "비활성"}
                    </Btn>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel title="오픈DB 자동전환 조건" sub="매일 지정 시각에 조건을 검사해 일괄 전환" icon={<Clock3 className="h-3.5 w-3.5" />}>
          <div className="space-y-3">
            <Row label="부재 차수 기준" hint="N차 부재 시 오픈DB로 전환">
              <Select
                value={db.settings.openAbsentStage}
                onChange={(e) => { setSettings({ openAbsentStage: Number(e.target.value) }); say("자동전환 조건이 변경되었습니다"); }}
                className="w-[104px]"
              >
                {[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}차 부재</option>)}
              </Select>
            </Row>
            <Row label="무접촉 일수" hint="마지막 접촉 후 N일 경과 시 전환">
              <Select
                value={db.settings.openIdleDays}
                onChange={(e) => { setSettings({ openIdleDays: Number(e.target.value) }); say("자동전환 조건이 변경되었습니다"); }}
                className="w-[104px]"
              >
                {[3, 5, 7, 10, 14].map((n) => <option key={n} value={n}>{n}일</option>)}
              </Select>
            </Row>
            <Row label="자동전환 실행 시각" hint="배치 실행 기준 시각">
              <Input
                type="time"
                value={db.settings.openRunAt}
                onChange={(e) => setSettings({ openRunAt: e.target.value })}
                className="w-[132px]"
              />
            </Row>
            <Row label="기본 일일 획득 제한" hint="신규 계정에 적용될 기본값">
              <Select
                value={db.settings.defaultDailyLimit}
                onChange={(e) => setSettings({ defaultDailyLimit: Number(e.target.value) })}
                className="w-[104px]"
              >
                {[3, 5, 7, 10].map((n) => <option key={n} value={n}>{n}건</option>)}
              </Select>
            </Row>
            <Row label="자동배정 방식" hint="미배정 DB 분배 규칙">
              <Select
                value={db.settings.autoAssignMode}
                onChange={(e) => setSettings({ autoAssignMode: e.target.value as "순번제" | "실적가중" })}
                className="w-[104px]"
              >
                <option value="순번제">순번제</option>
                <option value="실적가중">실적가중</option>
              </Select>
            </Row>
          </div>
        </Panel>
      </div>

      <div className="mb-4 grid grid-cols-[1fr_1fr] gap-4">
        <Panel title="광고매체 관리" sub="매체별 월 광고비는 CPA·기여이익 계산에 반영됩니다" icon={<Megaphone className="h-3.5 w-3.5" />} bodyClass="p-0">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <Th>매체</Th>
                <Th>인입 경로</Th>
                <Th className="text-right">월 광고비 (만원)</Th>
                <Th className="text-right">캠페인</Th>
                <Th className="text-right">노출</Th>
              </tr>
            </thead>
            <tbody>
              {db.media.map((m) => (
                <tr key={m.id} className={clsx("transition-colors hover:bg-soft", !m.active && "opacity-55")}>
                  <Td className="font-semibold">{m.name}</Td>
                  <Td className="text-muted">{m.channel}</Td>
                  <Td className="text-right">
                    <Input
                      value={spendEdit[m.id] ?? String(Math.round(m.spend / 10000))}
                      onChange={(e) => setSpendEdit((s) => ({ ...s, [m.id]: e.target.value.replace(/[^0-9]/g, "") }))}
                      onBlur={(e) => {
                        const v = Number(e.target.value || 0) * 10000;
                        setMediaSpend(m.id, v);
                        say(`${m.name} 광고비를 ${manwon(v)}으로 변경했습니다`);
                      }}
                      className="ml-auto h-[26px] w-[92px] text-right text-[12px]"
                      aria-label={`${m.name} 광고비`}
                    />
                  </Td>
                  <Td className="tnum text-right text-muted">{db.campaigns.filter((c) => c.mediaId === m.id).length}개</Td>
                  <Td className="text-right">
                    <Btn size="sm" variant={m.active ? "outline" : "primary"} onClick={() => toggleMedia(m.id)}>
                      {m.active ? "사용" : "중지"}
                    </Btn>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel title="상태값 관리" sub="상태 순서와 색상, 진행중 집계 포함 여부" icon={<Tags className="h-3.5 w-3.5" />} bodyClass="p-0">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <Th className="w-10">순서</Th>
                <Th>상태값</Th>
                <Th>표시 색상</Th>
                <Th className="text-right">보유량 집계</Th>
                <Th className="text-right">현재 건수</Th>
              </tr>
            </thead>
            <tbody>
              {db.statuses.map((s) => (
                <tr key={s.name} className="transition-colors hover:bg-soft">
                  <Td className="tnum text-muted">{s.order}</Td>
                  <Td><Pill kind={s.name} /></Td>
                  <Td>
                    <span className="flex items-center gap-1.5">
                      <span className="h-3 w-3 rounded-[3px] border border-line" style={{ background: s.color }} />
                      <span className="tnum text-[11.5px] text-muted">{s.color}</span>
                    </span>
                  </Td>
                  <Td className="text-right">
                    {s.countAsWorking ? <Tag tone="primary">포함</Tag> : <Tag>제외</Tag>}
                  </Td>
                  <Td className="tnum text-right font-semibold">{db.leads.filter((l) => l.status === s.name).length}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>

      <Panel title="변경이력 로그" sub="설정·권한·배정 변경이 사용자·시각과 함께 기록됩니다" icon={<ScrollText className="h-3.5 w-3.5" />} bodyClass="p-0">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>일시</Th>
              <Th>수행자</Th>
              <Th>대상</Th>
              <Th>변경 내용</Th>
              <Th>변경 전</Th>
              <Th>변경 후</Th>
            </tr>
          </thead>
          <tbody>
            {db.logs.map((l) => (
              <tr key={l.id} className="transition-colors hover:bg-soft">
                <Td className="tnum text-muted">{l.at}</Td>
                <Td className="font-semibold">{l.user}</Td>
                <Td>{l.target}</Td>
                <Td className="text-muted-strong">{l.action}</Td>
                <Td className="text-muted">{l.before}</Td>
                <Td className="font-semibold text-primary">{l.after}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}

function Row({ label, hint, children }: { label: string; hint: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-[5px] border border-line px-3 py-2">
      <div className="min-w-0 flex-1 leading-tight">
        <div className="text-[12.5px] font-semibold text-ink">{label}</div>
        <div className="text-[10.5px] text-muted">{hint}</div>
      </div>
      {children}
    </div>
  );
}
