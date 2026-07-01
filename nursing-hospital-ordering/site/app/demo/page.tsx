"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Boxes, LayoutDashboard, ArrowRight, Tag, FileSpreadsheet, ShoppingCart } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { Card, Eyebrow } from "@/components/demo/ui";

export default function DemoHome() {
  const { dispatch } = useDemo();
  const router = useRouter();

  const go = (role: "hospital" | "admin", href: string) => {
    dispatch({ type: "SET_ROLE", role });
    router.push(href);
  };

  return (
    <div>
      <div className="mb-10 border-b border-[#EBEEF3] pb-6">
        <Eyebrow>Interactive MVP Demo</Eyebrow>
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.02em] leading-[1.1] bg-gradient-to-br from-[#0A2540] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
          요양병원 B2B 발주 플랫폼<br />동작 데모
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#425466]">
          로그인 없이 바로 둘러보실 수 있습니다. <b className="text-[#0A2540]">병원별 맞춤단가 발주</b>부터 <b className="text-[#0A2540]">통합 관리자</b>,
          <b className="text-[#0A2540]"> ERP 엑셀 양방향 연동</b>까지 실제로 클릭해 확인해 보세요. 모든 변경은 브라우저에 저장되며, 상단 <b className="text-[#0A2540]">초기화</b>로 되돌릴 수 있습니다.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="p-6">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#2563EB] text-white"><Boxes className="h-6 w-6" /></span>
          <h2 className="mt-4 text-xl font-bold tracking-[-0.01em] text-[#0A2540]">병원 — 발주하기</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#697386]">병원을 선택하면 그 병원에 설정된 맞춤단가로 가격이 표시됩니다. 장바구니에 담아 발주하고 이력을 확인해 보세요.</p>
          <ul className="mt-4 space-y-2 text-sm text-[#425466]">
            <li className="flex items-center gap-2"><ShoppingCart className="h-4 w-4 text-[#2563EB]" /> 맞춤단가 상품 발주 · 장바구니</li>
            <li className="flex items-center gap-2"><ArrowRight className="h-4 w-4 text-[#2563EB]" /> 후불·통합정산 발주 완료 처리</li>
          </ul>
          <button onClick={() => go("hospital", "/demo/shop")} className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]">
            발주 화면 열기 <ArrowRight className="h-4 w-4" />
          </button>
        </Card>

        <Card className="p-6">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#2563EB] text-white"><LayoutDashboard className="h-6 w-6" /></span>
          <h2 className="mt-4 text-xl font-bold tracking-[-0.01em] text-[#0A2540]">관리자 — 운영하기</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#697386]">발주 통계를 보고, 병원별 단가를 매핑하고, 본사 ERP와 엑셀로 주고받아 출고·배송 상태를 일괄 업데이트합니다.</p>
          <ul className="mt-4 space-y-2 text-sm text-[#425466]">
            <li className="flex items-center gap-2"><Tag className="h-4 w-4 text-[#2563EB]" /> 병원별 단가 개별 입력 + 엑셀 일괄</li>
            <li className="flex items-center gap-2"><FileSpreadsheet className="h-4 w-4 text-[#2563EB]" /> ERP 엑셀 다운로드 / 업로드 상태 동기화</li>
          </ul>
          <button onClick={() => go("admin", "/demo/admin")} className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]">
            관리자 화면 열기 <ArrowRight className="h-4 w-4" />
          </button>
        </Card>
      </div>

      <p className="mt-8 text-sm text-[#697386]">
        추천 흐름: <Link href="/demo/shop" onClick={() => dispatch({ type: "SET_ROLE", role: "hospital" })} className="font-bold text-[#0A2540] hover:text-[#2563EB]">병원 발주</Link> →{" "}
        <Link href="/demo/admin/erp" onClick={() => dispatch({ type: "SET_ROLE", role: "admin" })} className="font-bold text-[#0A2540] hover:text-[#2563EB]">관리자 ERP 연동</Link>에서 엑셀로 상태를 한 번에 업데이트해 보세요.
      </p>
    </div>
  );
}
