"use client";

import { X, Download } from "lucide-react";
import type { Submission } from "@/lib/demo/types";
import { withVat } from "@/lib/demo/types";
import { Badge } from "./ui";

function fmtDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("ko-KR");
}

function num(v: string) {
  return v ? Number(v).toLocaleString() : "—";
}

export function DetailModal({
  sub,
  onClose,
  onExport,
}: {
  sub: Submission;
  onClose: () => void;
  onExport: () => void;
}) {
  const general = sub.products.filter((p) => p.kind === "범용");
  const exclusive = sub.products.filter((p) => p.kind === "전용");

  const info: [string, string][] = [
    ["직영여부", sub.store.ownership],
    ["사업자번호", sub.store.bizNo],
    ["대표자명", sub.store.ceo],
    ["보증보험", sub.store.insurance || "—"],
    ["평균매출액(월)", sub.store.avgSales || "—"],
    ["이메일", sub.store.email || "—"],
    ["점포연락처", sub.store.storePhone || "—"],
    ["담당자연락처", sub.store.managerPhone || "—"],
    ["잠금장치", sub.store.lock || "—"],
    ["결제일자", sub.store.paymentDate || "—"],
    ["주소", sub.store.address || "—"],
    ["첨부파일", sub.attachedFileName || "—"],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:p-8">
      <div className="w-full max-w-4xl rounded-[5px] border border-line bg-surface shadow-lg">
        {/* 헤더 */}
        <div className="sticky top-0 flex items-center justify-between gap-3 border-b border-line bg-surface px-5 py-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-ink">{sub.store.storeName}</h2>
            <Badge tone={sub.store.ownership === "직영" ? "accent" : "primary"}>{sub.store.ownership}</Badge>
            <span className="text-xs text-muted">제출 {fmtDate(sub.submittedAt)}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onExport}
              className="inline-flex items-center gap-1.5 rounded-[5px] bg-primary px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary-hover"
            >
              <Download className="h-3.5 w-3.5" />
              엑셀
            </button>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-[5px] text-muted transition-colors hover:bg-soft hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-5">
          {/* 매장 정보 */}
          <section>
            <h3 className="mb-2 text-sm font-semibold text-ink">매장 정보</h3>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 rounded-[5px] border border-line bg-soft/40 p-4 sm:grid-cols-2">
              {info.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 text-xs">
                  <dt className="shrink-0 text-muted">{k}</dt>
                  <dd className="text-right font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            {sub.store.note && (
              <p className="mt-2 rounded-[5px] border border-line bg-surface p-3 text-xs text-muted">
                비고: {sub.store.note}
              </p>
            )}
          </section>

          {/* 범용 */}
          <section>
            <h3 className="mb-2 text-sm font-semibold text-ink">
              범용 상품 <span className="text-muted">({general.length})</span>
            </h3>
            <div className="overflow-x-auto rounded-[5px] border border-line">
              <table className="w-full min-w-[720px] text-xs">
                <thead className="bg-soft text-left text-muted">
                  <tr>
                    {["매입처", "브랜드", "상품명", "규격/단위", "발주단위", "리드타임", "월사용량", "구매가", "과세"].map((h) => (
                      <th key={h} className="whitespace-nowrap px-2.5 py-2 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {general.length === 0 && (
                    <tr><td colSpan={9} className="px-3 py-4 text-center text-muted">범용 상품 없음</td></tr>
                  )}
                  {general.map((p) => (
                    <tr key={p.id} className="border-t border-line">
                      <td className="whitespace-nowrap px-2.5 py-2 text-ink">{p.supplier || "—"}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-ink">{p.brand || "—"}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 font-medium text-ink">{p.name}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-muted">{p.spec}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-muted">{p.orderUnit}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-muted">{p.leadTime}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-right tabular-nums text-muted">{p.monthlyUsage}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-right tabular-nums text-ink">{num(p.price)}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-muted">{p.tax}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 전용 */}
          <section>
            <h3 className="mb-2 text-sm font-semibold text-ink">
              전용 상품 <span className="text-muted">({exclusive.length})</span>
            </h3>
            <div className="overflow-x-auto rounded-[5px] border border-line">
              <table className="w-full min-w-[820px] text-xs">
                <thead className="bg-soft text-left text-muted">
                  <tr>
                    {["상품명", "규격", "BOX입수", "발주단위", "보관", "과/면세", "매입(별도)", "매입(포함)", "공급(별도)", "공급(포함)"].map((h) => (
                      <th key={h} className="whitespace-nowrap px-2.5 py-2 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {exclusive.length === 0 && (
                    <tr><td colSpan={10} className="px-3 py-4 text-center text-muted">전용 상품 없음</td></tr>
                  )}
                  {exclusive.map((p) => (
                    <tr key={p.id} className="border-t border-line">
                      <td className="whitespace-nowrap px-2.5 py-2 font-medium text-ink">{p.name}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-muted">{p.spec}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-right tabular-nums text-muted">{p.boxQty}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-muted">{p.storeOrderUnit}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-muted">{p.storage}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-muted">{p.tax}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-right tabular-nums text-ink">{num(p.hqPriceExVat)}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-right tabular-nums text-primary">{num(withVat(p.hqPriceExVat, p.tax))}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-right tabular-nums text-ink">{num(p.sellPriceExVat)}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-right tabular-nums text-primary">{num(withVat(p.sellPriceExVat, p.tax))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* OEM */}
          <section>
            <h3 className="mb-2 text-sm font-semibold text-ink">
              OEM 요청 <span className="text-muted">({sub.oems.length})</span>
            </h3>
            <div className="overflow-x-auto rounded-[5px] border border-line">
              <table className="w-full min-w-[720px] text-xs">
                <thead className="bg-soft text-left text-muted">
                  <tr>
                    {["제품명", "현재사용량", "레시피", "매입요청가", "추가요청사항"].map((h) => (
                      <th key={h} className="whitespace-nowrap px-2.5 py-2 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sub.oems.length === 0 && (
                    <tr><td colSpan={5} className="px-3 py-4 text-center text-muted">OEM 요청 없음</td></tr>
                  )}
                  {sub.oems.map((o) => (
                    <tr key={o.id} className="border-t border-line align-top">
                      <td className="whitespace-nowrap px-2.5 py-2 font-medium text-ink">{o.name}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-muted">{o.currentUsage}</td>
                      <td className="max-w-[280px] px-2.5 py-2 text-muted">{o.recipe}</td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-ink">{o.requestPrice}</td>
                      <td className="px-2.5 py-2 text-muted">{o.extraRequest}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
