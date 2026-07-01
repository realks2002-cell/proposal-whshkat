import { Check, X, Star, Boxes } from "lucide-react";

function Browser({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[8px] border border-line bg-surface shadow-sm">
      <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </span>
        <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">{url}</span>
      </div>
      {children}
    </div>
  );
}

function Field({ label, value, ok }: { label: string; value: string; ok?: boolean }) {
  return (
    <div>
      <p className="mb-1 text-[11px] text-muted">{label}</p>
      <div className={`flex items-center justify-between rounded-[5px] border bg-white px-3 py-2 text-[12px] text-ink ${ok ? "border-accent" : "border-line"}`}>
        <span>{value}</span>
        {ok && <Check className="h-3.5 w-3.5 text-accent" />}
      </div>
    </div>
  );
}

export function AppScreens() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* 1. 헬퍼 등록 폼 — 저장 성공/에러 상태 */}
      <Browser url="app.example.com/helper/register">
        <div className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary text-white"><Boxes className="h-4 w-4" /></span>
            <p className="text-sm font-bold text-ink">헬퍼 프로필 등록</p>
          </div>
          <div className="space-y-3">
            <Field label="이름" value="김민수" ok />
            <Field label="전문 카테고리" value="이사·운반" ok />
            <Field label="활동 지역" value="서울 강남구" ok />
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-[5px] bg-accent/10 px-3 py-2 text-[12px] font-semibold text-accent">
            <Check className="h-4 w-4 shrink-0" /> 프로필이 서버에 정상 저장되었습니다.
          </div>
          <div className="mt-2 flex items-center gap-2 rounded-[5px] bg-[#d43e76]/10 px-3 py-2 text-[11px] text-[#d43e76]">
            <X className="h-3.5 w-3.5 shrink-0" /> 이전: 저장 실패 시 사유 없이 화면 전환 — 예외처리로 복구
          </div>
          <button className="mt-4 w-full rounded-[5px] bg-primary py-2.5 text-[12px] font-semibold text-white">등록 완료</button>
        </div>
      </Browser>

      {/* 2. 관리자 매칭 기록 목록 — 실시간 상태 배지 */}
      <Browser url="admin.example.com/matches">
        <div className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-bold text-ink">매칭 기록</p>
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">● 실시간 갱신</span>
          </div>
          <div className="overflow-hidden rounded-[5px] border border-line">
            <div className="grid grid-cols-[1fr_1fr_auto] gap-2 border-b border-line bg-soft px-3 py-2 text-[10px] font-semibold text-muted">
              <span>유저</span><span>헬퍼</span><span>상태</span>
            </div>
            {[
              { u: "이서연", h: "김민수", s: "거래완료", tone: "done" },
              { u: "박준호", h: "정하늘", s: "매칭완료", tone: "match" },
              { u: "최유진", h: "김민수", s: "거래완료", tone: "done" },
              { u: "한지우", h: "오세훈", s: "매칭완료", tone: "match" },
            ].map((r, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2 border-b border-line px-3 py-2.5 text-[12px] text-ink last:border-0">
                <span>{r.u}</span>
                <span>{r.h}</span>
                <span className={`justify-self-start rounded-full px-2 py-0.5 text-[10px] font-semibold ${r.tone === "done" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"}`}>{r.s}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[10px] text-muted">* 사용자 웹의 매칭 발생이 단일 DB를 통해 관리자 목록에 즉시 반영됩니다.</p>
        </div>
      </Browser>

      {/* 3. 리뷰 작성 팝업 — 별점 + 텍스트 */}
      <Browser url="app.example.com/review">
        <div className="relative p-5">
          <div className="grid gap-2 opacity-40">
            {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-2.5 w-full rounded-[3px] bg-line/70" />)}
          </div>
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-ink/10 p-5">
            <div className="w-full max-w-[300px] rounded-[8px] border border-line bg-white p-5 shadow-md">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-bold text-ink">거래는 어떠셨나요?</p>
                <X className="h-4 w-4 text-muted" />
              </div>
              <div className="mb-3 flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className={`h-6 w-6 ${i < 4 ? "fill-accent text-accent" : "text-line"}`} />
                ))}
              </div>
              <div className="rounded-[5px] border border-line bg-soft px-3 py-2 text-[12px] text-ink">
                시간 약속을 잘 지켜주셨어요. 다음에도 부탁드릴게요!
              </div>
              <button className="mt-4 w-full rounded-[5px] bg-primary py-2.5 text-[12px] font-semibold text-white">리뷰 등록</button>
            </div>
          </div>
        </div>
      </Browser>

      {/* 4. 거래 완료 확인 카드 — 양측 상태 전환 */}
      <Browser url="app.example.com/match/1024">
        <div className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-bold text-ink">진행 중 매칭</p>
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">매칭완료</span>
          </div>
          <div className="rounded-[5px] border border-line p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-soft text-[12px] font-bold text-ink">김</span>
              <div>
                <p className="text-[12px] font-semibold text-ink">김민수 · 이사·운반</p>
                <p className="text-[11px] text-muted">2026-07-01 · 서울 강남구</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
              <div className="flex items-center justify-center gap-1.5 rounded-[5px] border border-accent bg-accent/5 py-2 font-semibold text-accent"><Check className="h-3.5 w-3.5" /> 유저 확인</div>
              <div className="flex items-center justify-center gap-1.5 rounded-[5px] border border-line bg-white py-2 text-muted">헬퍼 확인 대기</div>
            </div>
            <button className="mt-3 w-full rounded-[5px] bg-primary py-2.5 text-[12px] font-semibold text-white">거래 완료 처리</button>
          </div>
          <p className="mt-3 text-[10px] text-muted">* 양측 확인 시 매칭 상태가 '완료'로 전환되고 리뷰 작성이 열립니다.</p>
        </div>
      </Browser>
    </div>
  );
}
