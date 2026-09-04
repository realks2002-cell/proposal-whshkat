"use client";

import { createContext, useCallback, useContext, useState } from "react";
import Link from "next/link";
import type { Lead } from "./types";
import { Modal, Pill, Th, Td, EmptyState } from "@/components/ui";
import { useMaps } from "./store";
import { won } from "./format";

interface DrillCtx {
  open: (title: string, sub: string, leads: Lead[]) => void;
}
const C = createContext<DrillCtx | null>(null);

export function DrillProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ title: string; sub: string; leads: Lead[] } | null>(null);
  const open = useCallback((title: string, sub: string, leads: Lead[]) => {
    setState({ title, sub, leads });
  }, []);
  return (
    <C.Provider value={{ open }}>
      {children}
      <DrillModal state={state} onClose={() => setState(null)} />
    </C.Provider>
  );
}

export function useDrill() {
  const c = useContext(C);
  if (!c) throw new Error("DrillProvider 밖에서 useDrill 을 사용했습니다.");
  return c;
}

function DrillModal({
  state,
  onClose,
}: {
  state: { title: string; sub: string; leads: Lead[] } | null;
  onClose: () => void;
}) {
  const { repMap, mediaMap, campMap } = useMaps();
  return (
    <Modal open={!!state} onClose={onClose} title={state?.title ?? ""} width="max-w-5xl">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="text-[12px] text-muted">{state?.sub}</span>
        <span className="ml-auto rounded-[5px] border border-primary-line bg-primary-soft px-2 py-0.5 text-[11.5px] font-bold text-primary">
          {state?.leads.length ?? 0}건
        </span>
      </div>
      {state && state.leads.length === 0 ? (
        <EmptyState text="해당 조건의 고객이 없습니다" />
      ) : (
        <div className="max-h-[62vh] overflow-auto rounded-[5px] border border-line">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 z-10">
              <tr>
                <Th>Lead ID</Th>
                <Th>고객명</Th>
                <Th>문의차량</Th>
                <Th>유입매체</Th>
                <Th>캠페인</Th>
                <Th>현재담당</Th>
                <Th>상태</Th>
                <Th className="text-right">수수료</Th>
                <Th>등록일</Th>
              </tr>
            </thead>
            <tbody>
              {state?.leads.map((l) => (
                <tr key={l.id} className="transition-colors hover:bg-soft">
                  <Td>
                    <Link href={`/leads/${l.id}`} className="font-semibold text-primary hover:underline">
                      {l.id}
                    </Link>
                  </Td>
                  <Td className="font-semibold">{l.name}</Td>
                  <Td>{l.car}</Td>
                  <Td>{mediaMap.get(l.mediaId)?.name}</Td>
                  <Td className="text-muted">{campMap.get(l.campaignId)?.name}</Td>
                  <Td>{l.repId ? repMap.get(l.repId)?.name : l.isOpen ? <span className="font-semibold text-danger">오픈DB</span> : <span className="text-muted">미배정</span>}</Td>
                  <Td><Pill kind={l.status} /></Td>
                  <Td className="tnum text-right">{l.contract ? won(l.contract.commission) : "-"}</Td>
                  <Td className="tnum text-muted">{l.createdAt}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Modal>
  );
}

export function DrillNum({
  value,
  leads,
  title,
  sub,
  suffix,
  className,
}: {
  value: number | string;
  leads: Lead[];
  title: string;
  sub: string;
  suffix?: string;
  className?: string;
}) {
  const { open } = useDrill();
  const n = typeof value === "number" ? value : leads.length;
  if (!leads.length)
    return (
      <span className={className ?? "tnum text-muted"}>
        {typeof value === "number" ? value.toLocaleString("ko-KR") : value}
        {suffix}
      </span>
    );
  return (
    <button
      onClick={() => open(title, sub, leads)}
      className={
        className ??
        "tnum cursor-pointer font-semibold text-ink underline decoration-primary-line decoration-dotted underline-offset-[3px] transition-colors hover:text-primary hover:decoration-primary focus-visible:text-primary"
      }
      title={`${n}건 상세 보기`}
    >
      {typeof value === "number" ? value.toLocaleString("ko-KR") : value}
      {suffix}
    </button>
  );
}
