"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Store, LayoutDashboard, ArrowRight, RotateCcw, PackageOpen } from "lucide-react";
import { DemoTopBar } from "@/components/demo/ui";
import { loadSubmissions, resetSubmissions } from "@/lib/demo/storage";
import type { Submission } from "@/lib/demo/types";

export default function DemoHome() {
  const [subs, setSubs] = useState<Submission[] | null>(null);

  useEffect(() => {
    setSubs(loadSubmissions());
  }, []);

  function handleReset() {
    if (!window.confirm("샘플 데이터를 초기 상태로 되돌립니다. 계속할까요?")) return;
    setSubs(resetSubmissions());
  }

  const storeCount = subs?.length ?? 0;
  const productCount = subs?.reduce((a, s) => a + s.products.length, 0) ?? 0;

  return (
    <div className="min-h-svh bg-bg">
      <DemoTopBar active="home" />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-soft px-2.5 py-1 text-xs font-medium text-primary">
            <PackageOpen className="h-3.5 w-3.5" />
            동작 데모 · 로그인/DB 없음
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            가맹점·식자재 정보 수집 전산화 시스템
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            가맹점이 매장 정보와 식자재·상품 리스트를 웹으로 직접 입력하고, 본사 관리자가 통합 조회한 뒤
            엑셀로 추출하는 흐름을 실제로 클릭해 볼 수 있는 데모입니다. 입력한 내용은 브라우저(localStorage)에만
            저장되며 서버로 전송되지 않습니다.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/franchise-data-2867a7/demo/submit"
            className="group flex flex-col rounded-[5px] border border-line bg-surface p-6 transition-all hover:border-primary/40 hover:shadow-[0_2px_16px_rgba(29,78,216,0.08)]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-[5px] bg-primary/10 text-primary">
              <Store className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-ink">가맹점 정보 입력하기</h2>
            <p className="mt-1.5 text-sm text-muted">
              매장 정보 · 상품 리스트(범용/전용) · OEM 요청을 입력하고 제출합니다. 로그인 없이 바로 시작.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              입력 화면 열기
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            href="/franchise-data-2867a7/demo/admin"
            className="group flex flex-col rounded-[5px] border border-line bg-surface p-6 transition-all hover:border-accent/40 hover:shadow-[0_2px_16px_rgba(15,118,110,0.08)]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-[5px] bg-accent/10 text-accent">
              <LayoutDashboard className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-ink">관리자 대시보드 보기</h2>
            <p className="mt-1.5 text-sm text-muted">
              제출된 매장을 통합 조회·검색·필터하고, 4개 시트 엑셀로 다운로드합니다.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
              대시보드 열기
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 rounded-[5px] border border-line bg-soft/50 px-5 py-4">
          <div className="text-sm text-muted">
            현재 샘플 데이터:{" "}
            <span className="font-semibold text-ink">{storeCount}개 매장</span> ·{" "}
            <span className="font-semibold text-ink">{productCount}개 상품</span>
          </div>
          <button
            onClick={handleReset}
            className="ml-auto inline-flex items-center gap-1.5 rounded-[5px] border border-line bg-surface px-3 py-1.5 text-sm text-ink transition-colors hover:bg-soft"
          >
            <RotateCcw className="h-4 w-4" />
            샘플 데이터 초기화
          </button>
        </div>
      </main>
    </div>
  );
}
