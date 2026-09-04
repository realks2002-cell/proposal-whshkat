"use client";

import Link from "next/link";
import { ClipboardList, Truck, AlertTriangle, Wallet, ArrowUpRight, PhoneCall, PackageSearch } from "lucide-react";
import { useStore, useDerived, TODAY } from "@/lib/store";
import { Panel, Stat, Pill, Th, Td, Btn, EmptyState, PageHead } from "@/components/ui";
import { won, num, ym, orderTotals } from "@/lib/format";

export default function DashboardPage() {
  const { db } = useStore();
  const { custMap, itemMap, lowStock } = useDerived();

  const thisMonth = ym(TODAY);
  const prevMonth = "2026-08";
  const inMonth = (m: string) => db.orders.filter((o) => ym(o.orderDate) === m);
  const cur = inMonth(thisMonth);
  const prev = inMonth(prevMonth);

  const sales = (list: typeof db.orders) =>
    list.reduce((s, o) => s + orderTotals(o.lines, o.discount).supply, 0);
  const curSales = sales(cur);
  const prevSales = sales(prev);
  const waiting = db.orders.filter((o) => o.status === "출고대기");
  const received = db.orders.filter((o) => o.status === "접수");

  const recent = db.orders.slice(0, 9);

  const channelStat = ["전화", "문자", "카카오톡", "이메일", "방문"].map((ch) => ({
    ch,
    n: cur.filter((o) => o.channel === ch).length,
  })).filter((c) => c.n > 0);
  const chMax = Math.max(1, ...channelStat.map((c) => c.n));

  return (
    <div className="anim-in">
      <PageHead
        title="대시보드"
        sub={`${thisMonth.replace("-", "년 ")}월 기준 · 최근 갱신 ${TODAY.replace(/-/g, ".")}`}
        right={
          <>
            <Link href="/orders/new"><Btn variant="dark"><PhoneCall className="h-3.5 w-3.5" />주문 접수</Btn></Link>
            <Link href="/shipping"><Btn><Truck className="h-3.5 w-3.5" />출고 처리</Btn></Link>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-3">
        <Stat
          label="이번 달 주문 건수" en="Orders This Month" value={num(cur.length)} unit="건"
          icon={<ClipboardList className="h-4 w-4" />}
          delta={{ dir: cur.length >= prev.length ? "up" : "down", text: `${Math.abs(cur.length - prev.length)}건` }}
          hint={`전월 ${prev.length}건`} gauge={(cur.length / Math.max(1, prev.length)) * 100}
        />
        <Stat
          label="출고 대기" en="Pending Shipment" value={num(waiting.length + received.length)} unit="건"
          icon={<Truck className="h-4 w-4" />} tone="warning"
          hint={`접수 ${received.length} · 출고대기 ${waiting.length}`}
          gauge={((waiting.length + received.length) / Math.max(1, cur.length)) * 100}
        />
        <Stat
          label="재고 부족 품목" en="Below Safety Stock" value={num(lowStock.length)} unit="품목"
          icon={<AlertTriangle className="h-4 w-4" />} tone="danger"
          hint={`전체 ${db.items.length}품목 중`} gauge={(lowStock.length / db.items.length) * 100}
        />
        <Stat
          label="이번 달 매출 (공급가)" en="Net Sales This Month" value={num(Math.round(curSales / 10000))} unit="만원"
          icon={<Wallet className="h-4 w-4" />} tone="success"
          delta={{ dir: curSales >= prevSales ? "up" : "down", text: prevSales ? `${Math.abs(Math.round(((curSales - prevSales) / prevSales) * 100))}%` : "—" }}
          hint={`전월 ${num(Math.round(prevSales / 10000))}만원`}
          gauge={(curSales / Math.max(1, prevSales)) * 100}
        />
      </div>

      <div className="mt-4 grid grid-cols-[1.55fr_1fr] items-start gap-4">
        <Panel
          className="self-start"
          title="최근 주문" sub="전화·문자로 접수된 최신 주문" icon={<ClipboardList className="h-3.5 w-3.5" />}
          bodyClass=""
          right={<Link href="/orders"><Btn size="sm" variant="ghost">전체 보기 <ArrowUpRight className="h-3.5 w-3.5" /></Btn></Link>}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>주문번호</Th><Th>일자</Th><Th>거래처</Th><Th>접수</Th><Th>품목</Th>
                  <Th className="text-right">합계</Th><Th>상태</Th>
                </tr>
              </thead>
              <tbody>
                {recent.map((o) => {
                  const t = orderTotals(o.lines, o.discount);
                  const first = itemMap.get(o.lines[0]?.itemId);
                  return (
                    <tr key={o.id} className="transition-colors hover:bg-soft">
                      <Td className="font-mono text-[11.5px] font-semibold text-primary">{o.orderNo}</Td>
                      <Td className="text-muted">{o.orderDate.slice(5)}</Td>
                      <Td className="font-semibold">{custMap.get(o.customerId)?.name}</Td>
                      <Td className="text-muted">{o.channel}</Td>
                      <Td>
                        {first?.name}
                        {o.lines.length > 1 && <span className="text-muted"> 외 {o.lines.length - 1}건</span>}
                      </Td>
                      <Td className="tnum text-right font-semibold">{won(t.total)}</Td>
                      <Td><Pill kind={o.status} /></Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel
            title="재고 부족 알림" sub="안전재고 미달 품목" icon={<AlertTriangle className="h-3.5 w-3.5" />}
            bodyClass=""
            right={<Link href="/inventory"><Btn size="sm" variant="ghost">재고 관리</Btn></Link>}
          >
            {lowStock.length === 0 ? (
              <EmptyState text="부족 품목이 없습니다" sub="모든 품목이 안전재고 이상입니다" />
            ) : (
              <ul className="divide-y divide-line">
                {lowStock.map((i) => {
                  const ratio = Math.round((i.stock / i.safetyStock) * 100);
                  return (
                    <li key={i.id} className="px-4 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="truncate text-[12.5px] font-semibold text-ink">{i.name}</div>
                          <div className="font-mono text-[10.5px] text-muted">{i.code} · {i.spec}</div>
                        </div>
                        <div className="tnum shrink-0 text-right">
                          <div className="text-[13px] font-bold text-danger">{i.stock}</div>
                          <div className="text-[10.5px] text-muted">안전 {i.safetyStock}</div>
                        </div>
                      </div>
                      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-danger-soft">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, ratio)}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Panel>

          <Panel title="이번 달 접수 경로" sub="주문이 들어온 채널" icon={<PhoneCall className="h-3.5 w-3.5" />}>
            <ul className="space-y-2">
              {channelStat.map((c) => (
                <li key={c.ch} className="flex items-center gap-2">
                  <span className="w-14 shrink-0 text-[12px] text-muted-strong">{c.ch}</span>
                  <div className="h-[18px] flex-1 overflow-hidden rounded-[4px] bg-soft">
                    <div className="h-full rounded-[4px] bg-primary/85 transition-[width] duration-300" style={{ width: `${(c.n / chMax) * 100}%` }} />
                  </div>
                  <span className="tnum w-8 shrink-0 text-right text-[12px] font-bold text-ink">{c.n}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      <Panel
        className="mt-4"
        title="출고 대기 목록" sub="접수·출고대기 상태의 주문" icon={<PackageSearch className="h-3.5 w-3.5" />}
        bodyClass=""
        right={<Link href="/shipping"><Btn size="sm" variant="primary">출고 처리로 이동</Btn></Link>}
      >
        {received.length + waiting.length === 0 ? (
          <EmptyState text="출고 대기 중인 주문이 없습니다" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>주문번호</Th><Th>접수일</Th><Th>거래처</Th><Th>담당자</Th><Th>품목 수</Th>
                  <Th className="text-right">수량</Th><Th className="text-right">합계</Th><Th>상태</Th><Th>경과</Th>
                </tr>
              </thead>
              <tbody>
                {[...received, ...waiting].slice(0, 8).map((o) => {
                  const t = orderTotals(o.lines, o.discount);
                  const c = custMap.get(o.customerId);
                  const days = Math.round((new Date(TODAY).getTime() - new Date(o.orderDate).getTime()) / 86400000);
                  return (
                    <tr key={o.id} className={days >= 3 ? "bg-danger-soft/50 transition-colors" : "transition-colors hover:bg-soft"}>
                      <Td className="font-mono text-[11.5px] font-semibold text-primary">{o.orderNo}</Td>
                      <Td className="text-muted">{o.orderDate}</Td>
                      <Td className="font-semibold">{c?.name}</Td>
                      <Td className="text-muted">{c?.manager}</Td>
                      <Td className="tnum">{o.lines.length}</Td>
                      <Td className="tnum text-right">{o.lines.reduce((s, l) => s + l.qty, 0)}</Td>
                      <Td className="tnum text-right font-semibold">{won(t.total)}</Td>
                      <Td><Pill kind={o.status} /></Td>
                      <Td className={days >= 3 ? "font-bold text-danger" : "text-muted"}>{days}일</Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
