"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileSignature, Truck, XCircle } from "lucide-react";
import { useStore, useMaps } from "@/lib/store";
import { PageHead, Panel, Stat, Th, Td, Pill, Btn, Select, Input, EmptyState, Modal, Tag } from "@/components/ui";
import { won, manwon } from "@/lib/format";
import type { DeliveryStatus } from "@/lib/types";

const CANCELS = ["금융 심사 부결", "고객 변심", "타사 조건 이동", "출고 지연으로 취소", "차량 단종"];

export default function ContractsPage() {
  const { db, setDelivery, say } = useStore();
  const { repMap, mediaMap } = useMaps();
  const [filter, setFilter] = useState<"" | DeliveryStatus>("");
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [reason, setReason] = useState(CANCELS[0]);
  const [etc, setEtc] = useState("");

  const rows = useMemo(
    () =>
      db.leads
        .filter((l) => l.contract && (!filter || l.contract.delivery === filter))
        .sort((a, b) => (a.contract!.signedAt < b.contract!.signedAt ? 1 : -1)),
    [db.leads, filter]
  );

  const all = db.leads.filter((l) => l.contract);
  const wait = all.filter((l) => l.contract!.delivery === "출고대기");
  const done = all.filter((l) => l.contract!.delivery === "출고완료");
  const canceled = all.filter((l) => l.contract!.delivery === "계약취소");
  const revenue = all.filter((l) => l.status === "계약완료").reduce((s, l) => s + l.contract!.commission, 0);

  const confirmCancel = () => {
    if (!cancelId) return;
    setDelivery(cancelId, "계약취소", etc.trim() || reason);
    say("계약이 취소 처리되었습니다");
    setCancelId(null);
    setEtc("");
  };

  return (
    <>
      <PageHead title="계약·출고" sub={`계약 ${all.length}건 · 출고대기 ${wait.length}건 · 출고완료 ${done.length}건`} />

      <div className="mb-4 grid grid-cols-4 gap-3">
        <Stat label="계약 건수" en="Contracts" value={String(all.length - canceled.length)} unit="건" icon={<FileSignature className="h-4 w-4" />} hint={`취소 ${canceled.length}건 제외`} gauge={((all.length - canceled.length) / Math.max(all.length, 1)) * 100} />
        <Stat label="출고 대기" en="Awaiting Delivery" value={String(wait.length)} unit="건" icon={<Truck className="h-4 w-4" />} tone="warning" hint="차량 출고 준비중" gauge={(wait.length / Math.max(all.length, 1)) * 100} />
        <Stat label="출고 완료" en="Delivered" value={String(done.length)} unit="건" icon={<Truck className="h-4 w-4" />} tone="success" hint="인도 완료" gauge={(done.length / Math.max(all.length, 1)) * 100} />
        <Stat label="중개수수료 매출" en="Commission" value={manwon(revenue).replace("만원", "")} unit="만원" icon={<FileSignature className="h-4 w-4" />} tone="primary" hint="취소 건 제외" gauge={72} />
      </div>

      <Panel
        title="계약 목록"
        sub="계약 담당자와 차량 조건, 출고 상태를 관리합니다"
        icon={<FileSignature className="h-3.5 w-3.5" />}
        bodyClass="p-0"
        right={
          <Select value={filter} onChange={(e) => setFilter(e.target.value as "" | DeliveryStatus)} className="h-[28px] w-[124px] text-[12px]">
            <option value="">전체 상태</option>
            <option value="출고대기">출고대기</option>
            <option value="출고완료">출고완료</option>
            <option value="계약취소">계약취소</option>
          </Select>
        }
      >
        {rows.length === 0 ? (
          <EmptyState text="해당 상태의 계약이 없습니다" />
        ) : (
          <div className="max-h-[calc(100svh-330px)] overflow-auto">
            <table className="w-full border-collapse">
              <thead className="sticky top-0 z-10">
                <tr>
                  <Th>계약일</Th>
                  <Th>고객명</Th>
                  <Th>차량</Th>
                  <Th>상품</Th>
                  <Th className="text-right">기간</Th>
                  <Th className="text-right">월납입금</Th>
                  <Th className="text-right">선수금</Th>
                  <Th className="text-right">수수료</Th>
                  <Th>계약담당자</Th>
                  <Th>유입</Th>
                  <Th>출고상태</Th>
                  <Th className="text-right">액션</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => {
                  const c = l.contract!;
                  return (
                    <tr key={l.id} className={c.delivery === "계약취소" ? "bg-danger-soft/40" : "transition-colors hover:bg-soft"}>
                      <Td className="tnum text-muted">{c.signedAt}</Td>
                      <Td>
                        <Link href={`/leads/${l.id}`} className="font-semibold text-ink hover:text-primary hover:underline">{l.name}</Link>
                        {l.openCount > 0 && <Tag tone="danger">오픈 {l.openCount}회</Tag>}
                      </Td>
                      <Td>{c.car}</Td>
                      <Td><Tag tone={c.product === "장기렌트" ? "primary" : "soft"}>{c.product}</Tag></Td>
                      <Td className="tnum text-right">{c.term}개월</Td>
                      <Td className="tnum text-right">{won(c.monthly)}</Td>
                      <Td className="tnum text-right text-muted">{c.deposit ? won(c.deposit) : "0"}</Td>
                      <Td className="tnum text-right font-semibold">{won(c.commission)}</Td>
                      <Td>{repMap.get(c.repId)?.name}</Td>
                      <Td className="text-muted">{mediaMap.get(l.mediaId)?.name}</Td>
                      <Td>
                        <Pill kind={c.delivery} />
                        {c.cancelReason && <div className="mt-0.5 text-[10.5px] text-danger">{c.cancelReason}</div>}
                      </Td>
                      <Td className="text-right">
                        {c.delivery === "출고대기" && (
                          <span className="flex justify-end gap-1">
                            <Btn size="sm" variant="primary" onClick={() => { setDelivery(l.id, "출고완료"); say(`${l.name} 고객 출고 완료 처리`); }}>
                              출고완료
                            </Btn>
                            <Btn size="sm" variant="outline" onClick={() => setCancelId(l.id)}>취소</Btn>
                          </span>
                        )}
                        {c.delivery === "출고완료" && (
                          <Btn size="sm" variant="ghost" onClick={() => { setDelivery(l.id, "출고대기"); say("출고대기로 되돌렸습니다"); }}>
                            되돌리기
                          </Btn>
                        )}
                        {c.delivery === "계약취소" && <span className="text-[11.5px] text-muted">-</span>}
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Modal
        open={!!cancelId}
        onClose={() => setCancelId(null)}
        title="계약 취소 처리"
        width="max-w-md"
        footer={
          <>
            <Btn variant="outline" size="sm" onClick={() => setCancelId(null)}>닫기</Btn>
            <Btn variant="danger" size="sm" onClick={confirmCancel}>
              <XCircle className="h-3.5 w-3.5" /> 취소 확정
            </Btn>
          </>
        }
      >
        <div className="space-y-3">
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-muted-strong">취소 사유</span>
            <Select value={reason} onChange={(e) => setReason(e.target.value)}>
              {CANCELS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Select>
          </label>
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-muted-strong">상세 사유 (선택)</span>
            <Input value={etc} onChange={(e) => setEtc(e.target.value)} placeholder="입력 시 위 사유 대신 기록됩니다" />
          </label>
        </div>
      </Modal>
    </>
  );
}
