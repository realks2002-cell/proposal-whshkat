"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Boxes, LayoutDashboard, ArrowRight, Tag, FileSpreadsheet, FileInput } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { Card, Eyebrow } from "@/components/demo/ui";

export default function DemoHome() {
  const { dispatch } = useDemo();
  const router = useRouter();

  const go = (role: "affiliate" | "admin", href: string) => {
    dispatch({ type: "SET_ROLE", role });
    router.push(href);
  };

  return (
    <div>
      <div className="mb-10 border-b border-[#E3E6EA] pb-6">
        <Eyebrow>Interactive MVP Demo</Eyebrow>
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.02em] leading-[1.1] text-[#1A1F26]">
          동일산업 <span className="text-[#EA580C]">그룹 통합구매 플랫폼</span>
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5B6470]">
          전국 각 지역 <b className="text-[#1A1F26]">계열사 자재부서</b>가 올린 구매요청을, <b className="text-[#1A1F26]">본사 구매팀(중앙구매)</b>이 한곳에서 집계해
          <b className="text-[#1A1F26]"> 품목별로 통합 발주</b>하는 흐름입니다. 로그인 없이 두 역할을 직접 클릭해 보세요. 모든 변경은 브라우저에 저장되며, 상단 <b className="text-[#1A1F26]">초기화</b>로 되돌릴 수 있습니다.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="p-6">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#EA580C] text-white"><Boxes className="h-6 w-6" /></span>
          <h2 className="mt-4 text-xl font-bold tracking-[-0.01em] text-[#1A1F26]">계열사 — 구매요청</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B6470]">계열사를 선택하면 그 계열사에 적용되는 단가로 표시됩니다. 품번·규격을 확인하고 필요한 자재를 요청함에 담아 구매요청을 올리세요.</p>
          <ul className="mt-4 space-y-2 text-sm text-[#3D4550]">
            <li className="flex items-center gap-2"><FileInput className="h-4 w-4 text-[#EA580C]" /> 계열사 단가·MOQ 기준 품목 구매요청</li>
            <li className="flex items-center gap-2"><ArrowRight className="h-4 w-4 text-[#EA580C]" /> 요청 이력·진행 상태 조회</li>
          </ul>
          <button onClick={() => go("affiliate", "/demo/shop")} className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C2410C]">
            구매요청 화면 열기 <ArrowRight className="h-4 w-4" />
          </button>
        </Card>

        <Card className="p-6">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#1A1F26] text-white"><LayoutDashboard className="h-6 w-6" /></span>
          <h2 className="mt-4 text-xl font-bold tracking-[-0.01em] text-[#1A1F26]">본사 구매팀 — 집계·발주</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B6470]">전 계열사 구매요청을 집계하고, 같은 품목을 묶어 통합 발주합니다. 계열사별 단가를 매핑하고, ERP 업로드용 엑셀을 자동 생성합니다.</p>
          <ul className="mt-4 space-y-2 text-sm text-[#3D4550]">
            <li className="flex items-center gap-2"><Tag className="h-4 w-4 text-[#EA580C]" /> 품목별 통합 수요 집계 · 계열사별 단가</li>
            <li className="flex items-center gap-2"><FileSpreadsheet className="h-4 w-4 text-[#EA580C]" /> ERP 업로드용 엑셀 자동 생성</li>
          </ul>
          <button onClick={() => go("admin", "/demo/admin")} className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#1A1F26] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#000]">
            본사 구매팀 화면 열기 <ArrowRight className="h-4 w-4" />
          </button>
        </Card>
      </div>

      <p className="mt-8 text-sm text-[#5B6470]">
        추천 흐름: <Link href="/demo/shop" onClick={() => dispatch({ type: "SET_ROLE", role: "affiliate" })} className="font-bold text-[#1A1F26] hover:text-[#EA580C]">계열사 구매요청</Link> →{" "}
        <Link href="/demo/admin" onClick={() => dispatch({ type: "SET_ROLE", role: "admin" })} className="font-bold text-[#1A1F26] hover:text-[#EA580C]">본사 구매팀 집계</Link>에서 품목별 통합 수요를 확인해 보세요.
      </p>
    </div>
  );
}
