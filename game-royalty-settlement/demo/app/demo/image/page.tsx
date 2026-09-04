"use client";

import { useMemo, useState } from "react";
import { clsx } from "clsx";
import {
  ScanLine, FileImage, ZoomIn, ZoomOut, CircleCheck, TriangleAlert, RotateCcw, Sparkles,
} from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { channelById } from "@/lib/demo/data";
import { money, num, toKRW, won } from "@/lib/demo/calc";
import { Badge, Button, Panel, Th, Td, inputCls } from "@/components/demo/ui";
import { PageHead } from "@/components/demo/shell";

const confTone = (c: number) =>
  c >= 0.9 ? { tone: "success" as const, label: "높음" } : c >= 0.75 ? { tone: "primary" as const, label: "보통" } : { tone: "warning" as const, label: "확인필요" };

export default function ImageChannelPage() {
  const { quarter, ocr, ocrDone, updateOcr, confirmOcr, notify, collections } = useDemo();
  const ch = channelById("dmm")!;
  const [zoom, setZoom] = useState(1);
  const [focus, setFocus] = useState<string | null>(null);

  const needsCheck = ocr.filter((o) => o.conf < 0.75);
  const totalJPY = ocr.reduce((s, o) => s + o.amount, 0);
  const totalUnits = ocr.reduce((s, o) => s + o.units, 0);
  const collected = collections[quarter]?.dmm;

  const scanRows = useMemo(
    () => ocr.map((o) => ({ id: o.gameId, title: o.title, units: o.units, amount: o.amount, conf: o.conf })),
    [ocr],
  );

  return (
    <>
      <PageHead
        title="이미지 채널 처리"
        meta={
          <>
            <span>{ch.name} · {quarter}</span>
            <span className="text-line-strong">·</span>
            <span className="font-mono">DMM_2026Q2_settlement.png</span>
          </>
        }
        right={
          <>
            <Badge tone={ocrDone ? "success" : needsCheck.length > 0 ? "warning" : "primary"} dot>
              {ocrDone ? "검토 완료" : needsCheck.length > 0 ? `확인필요 ${needsCheck.length}건` : "검토 대기"}
            </Badge>
            <Button
              disabled={ocrDone}
              onClick={() => { confirmOcr(); notify(`${ch.name} 정산서 검토 완료 · ${ocr.length}건 반영`); }}
            >
              <CircleCheck className="h-[14px] w-[14px]" />
              {ocrDone ? "반영됨" : "검토 완료"}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <Panel
          title="원본 정산서"
          desc="퍼블리셔 발송 이미지 · 엑셀 원본 미제공"
          right={
            <div className="flex items-center gap-1">
              <button
                onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.1).toFixed(2)))}
                aria-label="축소"
                className="press rounded-[5px] border border-line bg-surface p-1.5 text-muted hover:bg-page hover:text-ink"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="w-[42px] text-center text-[11px] tabular-nums text-muted">{Math.round(zoom * 100)}%</span>
              <button
                onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(2)))}
                aria-label="확대"
                className="press rounded-[5px] border border-line bg-surface p-1.5 text-muted hover:bg-page hover:text-ink"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setZoom(1)}
                aria-label="원본 크기"
                className="press rounded-[5px] border border-line bg-surface p-1.5 text-muted hover:bg-page hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          }
          bodyClass="p-4"
        >
          <div
            className="relative overflow-auto rounded-[5px] p-5"
            style={{ background: "linear-gradient(150deg, var(--dark) 0%, var(--primary) 55%, var(--accent) 140%)" }}
          >
            <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-[5px] bg-black/35 px-1.5 py-0.5 text-[10px] font-semibold text-white">
              <FileImage className="h-3 w-3" />
              PNG · 1654 × 2339
            </span>

            <div
              className="mx-auto origin-top rounded-[5px] bg-paper p-5 shadow-lg"
              style={{ width: 420, transform: `scale(${zoom})`, transition: "transform 200ms cubic-bezier(.22,1,.36,1)" }}
            >
              <p className="text-center text-[13px] font-bold tracking-tight text-ink">株式会社 DMM GAMES</p>
              <p className="mt-0.5 text-center text-[11px] text-muted-strong">2026年度 第2四半期 販売実績報告書</p>
              <div className="mt-3 border-t border-b border-line py-1 text-[10px] text-muted-strong">
                対象期間 2026/04/01 – 2026/06/30 ・ 通貨 JPY ・ 発行日 2026/07/11
              </div>

              <table className="mt-3 w-full border-collapse text-[10px]">
                <thead>
                  <tr className="border-b border-line-strong text-muted-strong">
                    <th className="py-1 text-left font-semibold">商品名</th>
                    <th className="py-1 text-right font-semibold">販売数</th>
                    <th className="py-1 text-right font-semibold">売上金額</th>
                  </tr>
                </thead>
                <tbody>
                  {scanRows.map((r) => (
                    <tr
                      key={r.id}
                      onMouseEnter={() => setFocus(r.id)}
                      onMouseLeave={() => setFocus(null)}
                      className={clsx(
                        "border-b border-line/70",
                        focus === r.id && "bg-warning-soft outline outline-1 outline-warning",
                      )}
                    >
                      <td className="py-1 pr-2">{r.title}</td>
                      <td className="py-1 text-right tabular-nums">{num(r.units)}</td>
                      <td className={clsx("py-1 text-right tabular-nums", r.conf < 0.75 && "blur-[0.6px]")}>¥{num(r.amount)}</td>
                    </tr>
                  ))}
                  <tr className="font-semibold">
                    <td className="py-1.5">合計</td>
                    <td className="py-1.5 text-right tabular-nums">{num(totalUnits)}</td>
                    <td className="py-1.5 text-right tabular-nums">¥{num(totalJPY)}</td>
                  </tr>
                </tbody>
              </table>

              <p className="mt-4 text-[9px] leading-relaxed text-muted">
                ※ 本報告書は当社基準に基づき作成されたものです。ご不明点は経理部までご連絡ください。
              </p>
            </div>
          </div>
        </Panel>

        <Panel
          title="추출 결과"
          desc="인식 값을 그대로 사용하거나 직접 수정합니다"
          right={
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              OCR 인식 {ocr.length}행
            </span>
          }
          bodyClass="scroll-x"
        >
          <table className="w-full min-w-[560px] border-collapse">
            <thead>
              <tr>
                <Th>게임</Th>
                <Th align="right" className="w-[104px]">판매수량</Th>
                <Th align="right" className="w-[136px]">매출액 (JPY)</Th>
                <Th className="w-[104px]">신뢰도</Th>
              </tr>
            </thead>
            <tbody>
              {ocr.map((o) => {
                const t = confTone(o.conf);
                const low = o.conf < 0.75;
                return (
                  <tr
                    key={o.gameId}
                    onMouseEnter={() => setFocus(o.gameId)}
                    onMouseLeave={() => setFocus(null)}
                    className={clsx(low && "bg-warning-soft", focus === o.gameId && "outline outline-1 -outline-offset-1 outline-warning")}
                  >
                    <Td>
                      <span className="block text-[12px] font-semibold">{o.title}</span>
                      <span className="block text-[11px] text-muted">
                        {low ? "이미지 해상도 낮음 · 값 확인 필요" : "게임 마스터 자동 매칭 완료"}
                      </span>
                    </Td>
                    <Td align="right">
                      <input
                        className={clsx(inputCls, "text-right tabular-nums", low && "border-warning")}
                        value={o.units}
                        disabled={ocrDone}
                        aria-label={`${o.title} 판매수량`}
                        onChange={(e) => updateOcr(o.gameId, { units: Number(e.target.value.replace(/\D/g, "")) || 0 })}
                      />
                    </Td>
                    <Td align="right">
                      <input
                        className={clsx(inputCls, "text-right tabular-nums", low && "border-warning")}
                        value={o.amount}
                        disabled={ocrDone}
                        aria-label={`${o.title} 매출액`}
                        onChange={(e) => updateOcr(o.gameId, { amount: Number(e.target.value.replace(/\D/g, "")) || 0 })}
                      />
                    </Td>
                    <Td>
                      <Badge tone={t.tone}>
                        {low ? <TriangleAlert className="h-3 w-3" /> : <CircleCheck className="h-3 w-3" />}
                        {t.label} {Math.round(o.conf * 100)}%
                      </Badge>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-page">
                <Td className="text-[12px] font-semibold">합계</Td>
                <Td align="right" className="font-semibold">{num(totalUnits)}</Td>
                <Td align="right" className="font-semibold">{money(totalJPY, "JPY")}</Td>
                <Td className="text-[11px] text-muted">{won(toKRW(totalJPY, "JPY", quarter))}</Td>
              </tr>
            </tfoot>
          </table>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
              <ScanLine className="h-3.5 w-3.5" />
              {ocrDone
                ? `${collected?.updatedAt ?? ""} 반영 · ${collected?.by ?? ""}`
                : needsCheck.length > 0
                  ? `확인필요 ${needsCheck.length}건 — 값을 수정하면 신뢰도가 확정으로 바뀝니다`
                  : "모든 값 확인 완료"}
            </span>
            <Button
              disabled={ocrDone}
              onClick={() => { confirmOcr(); notify(`${ch.name} 정산서 검토 완료 · ${ocr.length}건 반영`); }}
            >
              <CircleCheck className="h-[14px] w-[14px]" />
              {ocrDone ? "반영됨" : "검토 완료"}
            </Button>
          </div>
        </Panel>
      </div>
    </>
  );
}
