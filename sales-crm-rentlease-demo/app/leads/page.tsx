"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Users, Download } from "lucide-react";
import { useStore, useMaps } from "@/lib/store";
import { PageHead, Panel, Th, Td, Pill, Input, Select, Btn, EmptyState, Tag } from "@/components/ui";
import { ownerTrail } from "@/lib/stats";
import { downloadCSV } from "@/lib/format";

const STATUSES = ["신규", "상담중", "부재", "견적발송", "계약완료", "계약취소", "진행의사없음", "결번·중복"];

export default function LeadsPage() {
  const { db } = useStore();
  const { repMap, mediaMap, campMap } = useMaps();
  const [q, setQ] = useState("");
  const [mediaId, setMediaId] = useState("");
  const [status, setStatus] = useState("");
  const [repId, setRepId] = useState("");

  const rows = useMemo(() => {
    const key = q.trim().toLowerCase();
    return db.leads.filter((l) => {
      if (mediaId && l.mediaId !== mediaId) return false;
      if (status && l.status !== status) return false;
      if (repId && l.repId !== repId) return false;
      if (!key) return true;
      return (
        l.name.toLowerCase().includes(key) ||
        l.phone.includes(key) ||
        l.id.toLowerCase().includes(key) ||
        l.car.toLowerCase().includes(key)
      );
    });
  }, [db.leads, q, mediaId, status, repId]);

  return (
    <>
      <PageHead
        title="고객DB"
        sub={`전체 ${db.leads.length}건 중 ${rows.length}건 표시`}
        right={
          <Btn
            variant="outline"
            size="sm"
            onClick={() =>
              downloadCSV(
                "고객DB.csv",
                [
                  ["Lead ID", "고객명", "연락처", "문의차량", "유입매체", "캠페인", "최초담당자", "현재담당자", "상태", "등록일"],
                  ...rows.map((l) => [
                    l.id, l.name, l.phone, l.car,
                    mediaMap.get(l.mediaId)?.name ?? "",
                    campMap.get(l.campaignId)?.name ?? "",
                    repMap.get(l.firstRepId)?.name ?? "미배정",
                    l.repId ? repMap.get(l.repId)?.name ?? "" : l.isOpen ? "오픈DB" : "미배정",
                    l.status, l.createdAt,
                  ]),
                ]
              )
            }
          >
            <Download className="h-3.5 w-3.5" /> CSV 내보내기
          </Btn>
        }
      />

      <Panel icon={<Users className="h-3.5 w-3.5" />} title="고객 목록" sub="행을 클릭하면 담당자 이력 타임라인이 열립니다" bodyClass="p-0">
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="고객명 · 연락처 · Lead ID · 차량"
              className="w-[260px] pl-8"
            />
          </div>
          <Select value={mediaId} onChange={(e) => setMediaId(e.target.value)} className="w-[136px]">
            <option value="">전체 매체</option>
            {db.media.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </Select>
          <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-[132px]">
            <option value="">전체 상태</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </Select>
          <Select value={repId} onChange={(e) => setRepId(e.target.value)} className="w-[136px]">
            <option value="">전체 담당자</option>
            {db.reps.filter((r) => r.role !== "관리자").map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </Select>
          {(q || mediaId || status || repId) && (
            <Btn variant="ghost" size="sm" onClick={() => { setQ(""); setMediaId(""); setStatus(""); setRepId(""); }}>
              필터 초기화
            </Btn>
          )}
        </div>

        {rows.length === 0 ? (
          <EmptyState text="조건에 맞는 고객이 없습니다" sub="검색어나 필터를 조정해 보세요" />
        ) : (
          <div className="max-h-[calc(100svh-260px)] overflow-auto">
            <table className="w-full border-collapse">
              <thead className="sticky top-0 z-10">
                <tr>
                  <Th>Lead ID</Th>
                  <Th>고객명</Th>
                  <Th>연락처</Th>
                  <Th>문의차량</Th>
                  <Th>유입매체</Th>
                  <Th>캠페인</Th>
                  <Th>최초담당자</Th>
                  <Th>현재담당자</Th>
                  <Th>상태</Th>
                  <Th>등록일</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => {
                  const trail = ownerTrail(l);
                  return (
                    <tr key={l.id} className="cursor-pointer transition-colors hover:bg-soft">
                      <Td>
                        <Link href={`/leads/${l.id}`} className="font-semibold text-primary hover:underline">{l.id}</Link>
                      </Td>
                      <Td className="font-semibold">
                        <Link href={`/leads/${l.id}`} className="hover:underline">{l.name}</Link>
                      </Td>
                      <Td className="tnum text-muted-strong">{l.phone}</Td>
                      <Td>{l.car}</Td>
                      <Td>{mediaMap.get(l.mediaId)?.name}</Td>
                      <Td className="text-muted">{campMap.get(l.campaignId)?.name}</Td>
                      <Td>{l.firstRepId ? repMap.get(l.firstRepId)?.name : <span className="text-muted">미배정</span>}</Td>
                      <Td>
                        <span className="flex items-center gap-1">
                          {l.repId ? (
                            repMap.get(l.repId)?.name
                          ) : l.isOpen ? (
                            <span className="font-semibold text-danger">오픈DB</span>
                          ) : (
                            <span className="text-muted">미배정</span>
                          )}
                          {trail.length > 1 && <Tag>{trail.length}인 경유</Tag>}
                        </span>
                      </Td>
                      <Td><Pill kind={l.status} /></Td>
                      <Td className="tnum text-muted">{l.createdAt}</Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  );
}
