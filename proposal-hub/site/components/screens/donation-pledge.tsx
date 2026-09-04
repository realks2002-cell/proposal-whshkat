import {
  PenLine, RotateCcw, Eraser, FileText, Download, Check, FileSignature, Tablet,
} from "lucide-react";

function Tab({ label, url, children }: { label: string; url: string; children: React.ReactNode }) {
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-[12px] border-[6px] border-ink bg-ink shadow-md">
        {/* 태블릿 상단 바 */}
        <div className="flex items-center gap-2 bg-ink px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          <span className="flex-1 rounded-[5px] bg-white/10 px-2.5 py-0.5 text-center text-[9px] text-white/70">{url}</span>
          <Tablet className="h-3 w-3 text-white/40" />
        </div>
        <div className="bg-bg">{children}</div>
      </div>
      <p className="mt-3 text-center text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

const FORM = [
  { k: "기부자 성명", v: "홍길동" },
  { k: "연락처", v: "010-1234-5678" },
  { k: "주소", v: "서울특별시 관악구 관악로 1" },
  { k: "기부 구분", v: "일시금", chip: true },
  { k: "기부금액", v: "10,000,000원" },
  { k: "기부용도", v: "대학 발전기금" },
  { k: "납부방법", v: "계좌이체" },
  { k: "약정일", v: "2026-06-29" },
];

const RECORDS = [
  { n: "홍길동", a: "10,000,000원", d: "06-29" },
  { n: "김영희", a: "3,000,000원", d: "06-29" },
  { n: "박철수", a: "500,000원", d: "06-28" },
];

export function AppScreens() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* 1. 약정서 입력 폼 (메인 태블릿, 가로) */}
      <Tab label="약정서 입력 — 태블릿 가로 화면" url="donation-pledge.app/pledge/new">
        <div className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-[15px] font-bold text-ink">대학 발전기금 기부약정서</h4>
              <p className="mt-0.5 text-[10px] text-muted">아래 내용을 확인하신 후 서명해 주세요.</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-soft px-2.5 py-1 text-[9px] font-semibold text-accent">
              <FileSignature className="h-3 w-3" /> 1 / 2 단계
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
            {FORM.map((f) => (
              <div key={f.k} className="border-b border-line pb-1.5">
                <p className="text-[9px] uppercase tracking-wider text-muted">{f.k}</p>
                <div className="mt-0.5">
                  {f.chip ? (
                    <span className="inline-block rounded-[5px] bg-primary px-2 py-0.5 text-[11px] font-semibold text-white">{f.v}</span>
                  ) : (
                    <p className="text-[12px] font-medium text-ink tabular-nums">{f.v}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[9px] text-muted">
              <Check className="h-3 w-3 text-accent" /> 입력값은 서명 직전 최종 확인됩니다.
            </p>
            <span className="rounded-[5px] bg-primary px-4 py-1.5 text-[11px] font-semibold text-white">서명하기</span>
          </div>
        </div>
      </Tab>

      {/* 하단 2컷 */}
      <div className="grid w-full sm:grid-cols-2 gap-6">

        {/* 2. 전자 서명 */}
        <Tab label="전자 서명 — 스타일러스 · 손가락" url="donation-pledge.app/pledge/sign">
          <div className="p-5">
            <p className="text-[11px] font-bold text-ink">전자 서명</p>
            <p className="mt-0.5 text-[9px] text-muted">위 내용에 동의하며 아래에 서명합니다.</p>

            <div className="relative mt-3 h-[120px] rounded-[8px] border-2 border-dashed border-line bg-white">
              <svg viewBox="0 0 280 120" className="h-full w-full" preserveAspectRatio="none">
                <path
                  d="M24 78 C40 40 52 96 66 62 C78 34 90 92 104 70 C116 52 122 86 138 58 C150 38 158 80 172 66 C188 50 196 88 214 60 C228 40 240 74 256 56"
                  fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                />
              </svg>
              <span className="absolute bottom-1.5 right-2.5 flex items-center gap-1 text-[8px] text-muted">
                <PenLine className="h-2.5 w-2.5" /> 홍길동
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1 text-[9px] font-medium text-ink">
                  <RotateCcw className="h-2.5 w-2.5" /> 다시쓰기
                </span>
                <span className="flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1 text-[9px] font-medium text-ink">
                  <Eraser className="h-2.5 w-2.5" /> 지우기
                </span>
              </div>
              <span className="rounded-[5px] bg-primary px-3 py-1 text-[10px] font-semibold text-white">제출</span>
            </div>
            <p className="mt-2.5 text-[8px] text-muted">* 스타일러스 또는 손가락으로 서명할 수 있습니다.</p>
          </div>
        </Tab>

        {/* 3. PDF 생성 · 관리자 다운로드 */}
        <Tab label="PDF 생성 · 관리자 다운로드" url="donation-pledge.app/admin/pledges">
          <div className="p-5">
            {/* 생성된 PDF 카드 */}
            <div className="flex items-center gap-3 rounded-[8px] border border-line bg-white p-3">
              <span className="grid h-11 w-9 shrink-0 place-items-center rounded-[5px] bg-soft text-accent">
                <FileText className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-[10px] font-semibold text-ink">20260629_홍길동_10000000.pdf</p>
                <p className="mt-0.5 flex items-center gap-1 text-[9px] text-accent">
                  <Check className="h-2.5 w-2.5" /> 서명 완료 · PDF 자동 생성됨
                </p>
              </div>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] bg-primary text-white">
                <Download className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* 관리자 목록 */}
            <p className="mt-4 text-[10px] font-bold text-ink">최근 약정 내역</p>
            <div className="mt-2 overflow-hidden rounded-[5px] border border-line">
              <div className="grid grid-cols-[1fr_1.1fr_0.6fr_auto] bg-soft px-2.5 py-1.5 text-[8px] font-semibold uppercase tracking-wider text-muted">
                <span>성명</span><span className="text-right">금액</span><span className="text-right">날짜</span><span className="pl-2.5">PDF</span>
              </div>
              {RECORDS.map((r) => (
                <div key={r.n} className="grid grid-cols-[1fr_1.1fr_0.6fr_auto] items-center border-t border-line bg-white px-2.5 py-1.5 text-[9px]">
                  <span className="font-medium text-ink">{r.n}</span>
                  <span className="text-right tabular-nums text-muted">{r.a}</span>
                  <span className="text-right tabular-nums text-muted">{r.d}</span>
                  <span className="grid h-5 w-5 place-items-center justify-self-end rounded-[5px] border border-line text-primary">
                    <Download className="h-3 w-3" />
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[8px] text-muted">* 관리자는 약정 PDF를 개별·일괄로 내려받을 수 있습니다.</p>
          </div>
        </Tab>
      </div>
    </div>
  );
}
