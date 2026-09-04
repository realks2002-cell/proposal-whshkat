"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";
import {
  UploadCloud, FileSpreadsheet, CircleCheck, CircleAlert, CircleX, ScanLine,
  Columns3, RefreshCw, ChevronRight,
} from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { columnsOf, previewRows, type PreviewRow } from "@/lib/demo/data";
import { num } from "@/lib/demo/calc";
import { Badge, Button, Panel, Th, Td, Empty } from "@/components/demo/ui";
import { PageHead } from "@/components/demo/shell";

type Phase = "idle" | "uploading" | "parsed";

const LEVEL = {
  ok: { tone: "success" as const, label: "정상", Icon: CircleCheck },
  warn: { tone: "warning" as const, label: "경고", Icon: CircleAlert },
  error: { tone: "danger" as const, label: "오류", Icon: CircleX },
};

export default function UploadPage() {
  const { quarter, channels, collections, mappings, markCollected, notify } = useDemo();
  const cur = collections[quarter] ?? {};
  const uploadable = channels.filter((c) => c.auto !== "ocr");

  const [channelId, setChannelId] = useState(uploadable[0]?.id ?? "");
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [drag, setDrag] = useState(false);

  const channel = channels.find((c) => c.id === channelId);
  const mapping = mappings[channelId] ?? {};
  const mapped = Object.keys(mapping).length > 0;
  const cols = channel ? columnsOf(channel) : [];

  const rows: PreviewRow[] = useMemo(
    () => (channel && mapped ? previewRows(quarter, channelId, mapping) : []),
    [channel, channelId, mapping, mapped, quarter],
  );

  const ok = rows.filter((r) => r.level === "ok").length;
  const warn = rows.filter((r) => r.level === "warn").length;
  const err = rows.filter((r) => r.level === "error").length;
  const fileName = channel ? `${channel.short}_${quarter.replace("-", "")}_sales.${channel.format === "CSV" ? "csv" : "xlsx"}` : "";

  useEffect(() => {
    setPhase("idle");
    setProgress(0);
  }, [channelId, quarter]);

  useEffect(() => {
    if (phase !== "uploading") return;
    const t = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { window.clearInterval(t); setPhase("parsed"); return 100; }
        return p + 8;
      });
    }, 55);
    return () => window.clearInterval(t);
  }, [phase]);

  const start = () => { setProgress(0); setPhase("uploading"); };

  return (
    <>
      <PageHead
        title="로우 데이터 업로드"
        meta={<span>{quarter} · 채널 원본 파일을 매핑 규칙에 따라 표준 항목으로 변환</span>}
        right={
          <Link href="/demo/mapping">
            <Button variant="outline"><Columns3 className="h-[14px] w-[14px]" />매핑 규칙 관리</Button>
          </Link>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[268px_1fr]">
        <Panel title="채널 선택" bodyClass="p-2">
          <ul className="space-y-1">
            {channels.map((c) => {
              const st = cur[c.id]?.status ?? "미수집";
              const active = c.id === channelId;
              const ocr = c.auto === "ocr";
              return (
                <li key={c.id}>
                  {ocr ? (
                    <Link
                      href="/demo/image"
                      className="press flex w-full items-center gap-2 rounded-[5px] border border-transparent px-2.5 py-2 text-left hover:bg-page"
                    >
                      <ScanLine className="h-[15px] w-[15px] shrink-0 text-accent" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12px] font-semibold">{c.name}</span>
                        <span className="block text-[11px] text-muted">이미지 정산서 · OCR 처리</span>
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted" />
                    </Link>
                  ) : (
                    <button
                      onClick={() => setChannelId(c.id)}
                      aria-pressed={active}
                      className={clsx(
                        "press flex w-full items-center gap-2 rounded-[5px] border px-2.5 py-2 text-left",
                        active ? "border-primary bg-primary-soft" : "border-transparent hover:bg-page",
                      )}
                    >
                      <FileSpreadsheet className={clsx("h-[15px] w-[15px] shrink-0", active ? "text-primary" : "text-muted")} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12px] font-semibold">{c.name}</span>
                        <span className="block text-[11px] text-muted">{c.currency} · {c.format}</span>
                      </span>
                      <Badge tone={st === "완료" ? "success" : st === "검토필요" ? "warning" : "neutral"}>{st}</Badge>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </Panel>

        <div className="space-y-4">
          <Panel
            title={channel ? `${channel.name} 파일 업로드` : "파일 업로드"}
            desc={channel ? `허용 확장자 ${channel.format} · 수신 계정 ${channel.account}` : undefined}
            bodyClass="p-4"
            right={
              phase === "parsed" ? (
                <Button size="sm" variant="outline" onClick={start}><RefreshCw className="h-3.5 w-3.5" />다시 업로드</Button>
              ) : undefined
            }
          >
            {!mapped ? (
              <Empty
                icon={<Columns3 className="h-5 w-5" />}
                title="매핑 규칙이 등록되지 않은 채널입니다"
                desc="원본 열 이름과 시스템 표준 항목을 먼저 연결하면 업로드가 가능합니다."
                action={<Link href="/demo/mapping"><Button size="sm">매핑 규칙 만들기</Button></Link>}
              />
            ) : phase === "uploading" ? (
              <div className="px-2 py-8">
                <div className="mx-auto max-w-[420px]">
                  <div className="mb-2 flex items-baseline justify-between">
                    <span className="truncate font-mono text-[12px]">{fileName}</span>
                    <span className="text-[12px] font-semibold tabular-nums text-primary">{Math.min(progress, 100)}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-[5px] bg-soft" role="progressbar" aria-valuenow={Math.min(progress, 100)} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-full rounded-[5px] bg-primary transition-[width] duration-100" style={{ width: `${Math.min(progress, 100)}%` }} />
                  </div>
                  <p className="mt-2 text-[11px] text-muted">
                    {progress < 45 ? "파일 읽는 중" : progress < 80 ? "매핑 규칙 적용 중" : "게임 마스터 대조 중"}
                  </p>
                </div>
              </div>
            ) : phase === "idle" ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => { e.preventDefault(); setDrag(false); start(); }}
                className={clsx(
                  "flex flex-col items-center justify-center gap-2 rounded-[5px] border border-dashed px-6 py-12 text-center transition-colors",
                  drag ? "border-primary bg-primary-soft" : "border-line-strong bg-page",
                )}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[5px] bg-surface text-primary shadow-sm">
                  <UploadCloud className="h-5 w-5" />
                </span>
                <p className="text-[13px] font-semibold">파일을 끌어다 놓거나 직접 선택하세요</p>
                <p className="text-[12px] text-muted">{channel?.format} · 최대 50MB</p>
                <Button className="mt-2" onClick={start}>파일 선택</Button>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-4">
                <div className="rounded-[5px] border border-line bg-page px-3 py-2.5 sm:col-span-1">
                  <p className="text-[11px] text-muted">업로드 파일</p>
                  <p className="mt-1 truncate font-mono text-[12px] font-semibold">{fileName}</p>
                </div>
                {[
                  { label: "정상", n: ok, tone: "success" as const },
                  { label: "경고", n: warn, tone: "warning" as const },
                  { label: "오류", n: err, tone: "danger" as const },
                ].map((x) => (
                  <div key={x.label} className="rounded-[5px] border border-line bg-page px-3 py-2.5">
                    <p className="text-[11px] text-muted">{x.label}</p>
                    <p
                      className={clsx(
                        "mt-0.5 text-[20px] font-bold leading-none tabular-nums",
                        x.n === 0 ? "text-muted" : x.tone === "success" ? "text-success" : x.tone === "warning" ? "text-warning" : "text-danger",
                      )}
                    >
                      {num(x.n)}<span className="ml-0.5 text-[12px] font-semibold">행</span>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </Panel>

          {phase === "parsed" && (
            <Panel
              title="파싱 결과 미리보기"
              desc={`원본 열 → 표준 항목 변환 결과 · 상위 ${rows.length}행`}
              right={
                <Button
                  disabled={err > 0}
                  onClick={() => { markCollected(channelId, { file: fileName }); notify(`${channel?.name} 수집 확정 (${num(ok + warn)}행)`); }}
                >
                  {err > 0 ? `오류 ${err}행 해결 후 확정 가능` : "수집 확정"}
                </Button>
              }
              bodyClass="scroll-x"
            >
              <table className="w-full min-w-[820px] border-collapse">
                <thead>
                  <tr>
                    <Th className="w-[46px]" align="center">#</Th>
                    {cols.map((c) => (
                      <Th key={c}>
                        <span className="block">{c}</span>
                        <span className="block font-normal normal-case tracking-normal text-primary">
                          {(Object.entries(mapping).find(([, v]) => v === c)?.[0] as string) ?? "미사용"}
                        </span>
                      </Th>
                    ))}
                    <Th className="w-[92px]">검증</Th>
                    <Th>사유</Th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const L = LEVEL[r.level];
                    return (
                      <tr
                        key={r.no}
                        className={clsx(
                          "hover:bg-page",
                          r.level === "error" && "bg-danger-soft",
                          r.level === "warn" && "bg-warning-soft",
                        )}
                      >
                        <Td align="center" className="text-muted">{r.no}</Td>
                        {cols.map((c) => (
                          <Td key={c} className={clsx(!r.cells[c] && "text-muted")}>{r.cells[c] || "—"}</Td>
                        ))}
                        <Td>
                          <Badge tone={L.tone}><L.Icon className="h-3 w-3" />{L.label}</Badge>
                        </Td>
                        <Td className="text-muted">{r.note || "—"}</Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
