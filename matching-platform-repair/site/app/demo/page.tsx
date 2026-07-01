"use client";

import { useRouter } from "next/navigation";
import { UserPlus, Search, ClipboardCheck, LayoutDashboard, ArrowRight, ShieldCheck } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { Card, Eyebrow } from "@/components/demo/ui";
import { Role } from "@/lib/demo/data";

const ITEMS = [
  {
    no: "2-1",
    Icon: UserPlus,
    title: "헬퍼 등록 — 저장·화면전환 오류 수정",
    desc: "입력한 프로필이 정상 저장되고, 빈 필드가 있으면 정확한 사유를 안내합니다(에러 예외처리).",
    role: "헬퍼" as Role,
    href: "/demo/helper",
    cta: "헬퍼 등록 열기",
  },
  {
    no: "2-2",
    Icon: LayoutDashboard,
    title: "카테고리 관리(CRUD) — 관리자",
    desc: "관리자가 카테고리를 추가·수정·삭제합니다. 남아있던 테스트 카테고리를 삭제해 정리하는 모습도 시연합니다.",
    role: "관리자" as Role,
    href: "/demo/admin",
    cta: "관리자 열기",
  },
  {
    no: "2-3",
    Icon: Search,
    title: "매칭 생성 → 관리자 실시간 반영",
    desc: "유저가 카테고리로 헬퍼를 찾아 매칭하면, 같은 데이터가 관리자 매칭 기록에 바로 나타납니다(단일 DB 구조).",
    role: "유저" as Role,
    href: "/demo/request",
    cta: "요청·매칭 열기",
  },
  {
    no: "2-4",
    Icon: ClipboardCheck,
    title: "거래완료(양측 확인) → 리뷰 팝업",
    desc: "유저·헬퍼 양측이 모두 거래완료를 눌러야 확정되고, 확정된 건만 별점·리뷰 팝업으로 후기를 남깁니다.",
    role: "유저" as Role,
    href: "/demo/matches",
    cta: "매칭·거래완료 열기",
  },
];

export default function DemoHome() {
  const { dispatch } = useDemo();
  const router = useRouter();

  const go = (role: Role, href: string) => {
    dispatch({ type: "SET_ROLE", role });
    router.push(href);
  };

  return (
    <div>
      <div className="mb-10 border-b border-[#E8E5F3] pb-6">
        <Eyebrow>Interactive MVP Demo</Eyebrow>
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.02em] leading-[1.1] bg-gradient-to-br from-[#1A1726] via-[#1D4ED8] to-[#0F766E] bg-clip-text text-transparent">
          헬퍼–유저 매칭 플랫폼<br />정상화 사이클 데모
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#6A6680]">
          이 데모는 <b className="text-[#1A1726]">정상화된 매칭 사이클</b>을 직접 클릭해 보는 화면입니다. 실제 클라이언트 코드가 아니라{" "}
          <b className="text-[#1A1726]">목표 동작</b>을 보여주는 프론트 목업이며, 로그인·DB 없이 동작합니다. 모든 변경은 브라우저에 저장되고 상단{" "}
          <b className="text-[#1A1726]">초기화</b>로 되돌릴 수 있습니다.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F4F2FF] px-3.5 py-1.5 text-[13px] font-semibold text-[#1D4ED8]">
          <ShieldCheck className="h-4 w-4" /> 상단 역할 토글로 유저 / 헬퍼 / 관리자를 전환하며 시연하세요.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {ITEMS.map(({ no, Icon, title, desc, role, href, cta }) => (
          <Card key={no} className="flex flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#1D4ED8] text-white"><Icon className="h-6 w-6" /></span>
              <span className="rounded-full bg-[#F4F2FF] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">수정 과업 {no}</span>
            </div>
            <h2 className="mt-4 text-lg font-bold tracking-[-0.01em] text-[#1A1726]">{title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6A6680]">{desc}</p>
            <button
              onClick={() => go(role, href)}
              className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF]"
            >
              {cta} <ArrowRight className="h-4 w-4" />
            </button>
          </Card>
        ))}
      </div>

      <p className="mt-8 text-sm text-[#6A6680]">
        추천 흐름:{" "}
        <button onClick={() => go("헬퍼", "/demo/helper")} className="font-bold text-[#1A1726] hover:text-[#1D4ED8]">헬퍼 등록</button> →{" "}
        <button onClick={() => go("유저", "/demo/request")} className="font-bold text-[#1A1726] hover:text-[#1D4ED8]">유저 요청·매칭</button> →{" "}
        <button onClick={() => go("유저", "/demo/matches")} className="font-bold text-[#1A1726] hover:text-[#1D4ED8]">거래완료·리뷰</button> →{" "}
        <button onClick={() => go("관리자", "/demo/admin")} className="font-bold text-[#1A1726] hover:text-[#1D4ED8]">관리자에서 실시간 반영 확인</button>
      </p>
    </div>
  );
}
