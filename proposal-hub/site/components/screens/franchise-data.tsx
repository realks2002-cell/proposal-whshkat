import { Search, Download, Plus, Store, Package } from "lucide-react";

function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[8px] border border-line bg-surface shadow-sm">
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

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-[5px] border border-line bg-bg px-2.5 py-1.5">
      <p className="text-[9px] text-muted">{k}</p>
      <p className="text-[11px] font-semibold text-ink truncate">{v}</p>
    </div>
  );
}

// 고객 입력 화면 목업
function SubmitScreen() {
  const rows = [
    { g: "범용", name: "오징어(다리)튀김가루", spec: "PK/1kg", buy: "7,190", vat: "7,909", tax: "과세" },
    { g: "범용", name: "냉동 감자튀김 크링클", spec: "BOX/9kg", buy: "18,500", vat: "20,350", tax: "과세" },
    { g: "전용", name: "시그니처 소스 (레시피)", spec: "PK/2kg", buy: "12,000", vat: "13,200", tax: "과세" },
    { g: "전용", name: "수제 절임무", spec: "EA/500g", buy: "1,400", vat: "1,400", tax: "면세" },
  ];
  return (
    <BrowserFrame url="franchise-data.app / 가맹점 정보 입력">
      <div className="p-4">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-primary/15 text-primary"><Store className="h-3.5 w-3.5" /></span>
          <p className="text-[13px] font-bold text-ink">가맹점 정보 입력</p>
          <span className="ml-auto rounded-full bg-soft px-2 py-0.5 text-[9px] font-semibold text-muted">로그인 없이 입력</span>
        </div>

        {/* 매장 정보 */}
        <p className="mt-4 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-accent">매장 정보</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          <Field k="매장명" v="행복김밥 강남점" />
          <Field k="직영여부" v="가맹" />
          <Field k="사업자번호" v="123-45-67890" />
          <Field k="대표자명" v="김영수" />
          <Field k="평균매출액" v="42,000,000" />
          <Field k="결제일자" v="매월 25일" />
          <Field k="담당자 연락처" v="010-2345-6789" />
          <Field k="보증보험" v="가입 (2천만)" />
        </div>

        {/* 상품 반복행 그리드 */}
        <div className="mt-4 mb-1.5 flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded-[4px] bg-primary/15 text-primary"><Package className="h-3 w-3" /></span>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">상품 리스트 · 엑셀형 반복 입력</p>
          <span className="ml-auto inline-flex items-center gap-1 rounded-[5px] bg-primary px-2 py-1 text-[9px] font-semibold text-white"><Plus className="h-2.5 w-2.5" /> 행 추가</span>
        </div>
        <div className="overflow-hidden rounded-[5px] border border-line">
          <table className="w-full text-[10px]">
            <thead>
              <tr className="bg-soft text-muted">
                <th className="px-2 py-1.5 text-left font-semibold">구분</th>
                <th className="px-2 py-1.5 text-left font-semibold">상품명</th>
                <th className="px-2 py-1.5 text-left font-semibold">규격/단위</th>
                <th className="px-2 py-1.5 text-right font-semibold">구매가</th>
                <th className="px-2 py-1.5 text-right font-semibold">VAT포함</th>
                <th className="px-2 py-1.5 text-center font-semibold">과세</th>
              </tr>
            </thead>
            <tbody className="text-ink">
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-line">
                  <td className="px-2 py-1.5">
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${r.g === "전용" ? "bg-accent/15 text-accent" : "bg-primary/12 text-primary"}`}>{r.g}</span>
                  </td>
                  <td className="px-2 py-1.5 font-medium truncate max-w-[120px]">{r.name}</td>
                  <td className="px-2 py-1.5 text-muted">{r.spec}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{r.buy}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums font-semibold text-primary">{r.vat}</td>
                  <td className="px-2 py-1.5 text-center text-muted">{r.tax}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-1.5 text-[9px] text-muted">* 구매가 입력 시 <b className="text-primary">VAT 포함가 자동 계산</b> (과세 ×1.1 · 면세 동일). 상품구분(범용/전용)에 따라 칸이 자동으로 바뀝니다.</p>
      </div>
    </BrowserFrame>
  );
}

// 관리자 대시보드 목업
function AdminScreen() {
  const kpi = [
    { k: "제출 매장", v: "3" },
    { k: "총 상품 수", v: "18" },
    { k: "직영 / 가맹", v: "1 / 2" },
    { k: "최근 제출", v: "07-06" },
  ];
  const list = [
    { name: "행복김밥 강남점", type: "가맹", biz: "123-45-67890", cnt: "7", date: "07-06" },
    { name: "천우치킨 본점", type: "직영", biz: "220-81-55510", cnt: "6", date: "07-05" },
    { name: "나무카페 홍대점", type: "가맹", biz: "418-22-71204", cnt: "5", date: "07-04" },
  ];
  return (
    <BrowserFrame url="franchise-data.app / admin">
      <div className="p-4">
        <div className="flex items-center gap-2">
          <p className="text-[13px] font-bold text-ink">관리자 대시보드</p>
          <span className="ml-auto inline-flex items-center gap-1 rounded-[5px] bg-primary px-2.5 py-1 text-[9px] font-semibold text-white"><Download className="h-2.5 w-2.5" /> 엑셀 다운로드</span>
        </div>

        {/* KPI */}
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {kpi.map((c) => (
            <div key={c.k} className="rounded-[5px] border border-line bg-bg p-2">
              <p className="text-[9px] text-muted">{c.k}</p>
              <p className="mt-0.5 text-[15px] font-extrabold text-ink tabular-nums">{c.v}</p>
            </div>
          ))}
        </div>

        {/* 검색 · 필터 */}
        <div className="mt-3 flex items-center gap-1.5">
          <div className="flex flex-1 items-center gap-1.5 rounded-[5px] border border-line bg-bg px-2 py-1.5">
            <Search className="h-3 w-3 text-muted" />
            <span className="text-[10px] text-muted">매장명 · 사업자번호 검색</span>
          </div>
          <span className="rounded-[5px] bg-primary/12 px-2 py-1.5 text-[9px] font-semibold text-primary">전체</span>
          <span className="rounded-[5px] border border-line px-2 py-1.5 text-[9px] text-muted">직영</span>
          <span className="rounded-[5px] border border-line px-2 py-1.5 text-[9px] text-muted">가맹</span>
        </div>

        {/* 목록 테이블 */}
        <div className="mt-2 overflow-hidden rounded-[5px] border border-line">
          <table className="w-full text-[10px]">
            <thead>
              <tr className="bg-soft text-muted">
                <th className="px-2 py-1.5 text-left font-semibold">매장명</th>
                <th className="px-2 py-1.5 text-left font-semibold">구분</th>
                <th className="px-2 py-1.5 text-left font-semibold">사업자번호</th>
                <th className="px-2 py-1.5 text-right font-semibold">상품수</th>
                <th className="px-2 py-1.5 text-right font-semibold">제출일</th>
              </tr>
            </thead>
            <tbody className="text-ink">
              {list.map((r, i) => (
                <tr key={i} className="border-t border-line">
                  <td className="px-2 py-1.5 font-medium">{r.name}</td>
                  <td className="px-2 py-1.5">
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${r.type === "직영" ? "bg-accent/15 text-accent" : "bg-primary/12 text-primary"}`}>{r.type}</span>
                  </td>
                  <td className="px-2 py-1.5 font-mono text-muted">{r.biz}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{r.cnt}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums text-muted">{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-1.5 text-[9px] text-muted">* 매장 클릭 시 상품·OEM 상세, 엑셀은 <b className="text-primary">기존 양식(매장·범용·전용·OEM 4시트)</b> 그대로 추출됩니다.</p>
      </div>
    </BrowserFrame>
  );
}

export function AppScreens() {
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <SubmitScreen />
      <AdminScreen />
    </div>
  );
}
