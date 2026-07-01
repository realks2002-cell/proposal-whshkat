import type { Metadata } from "next";
import { DemoProvider } from "@/lib/demo/store";
import { DemoShell } from "@/components/demo/shell";

export const metadata: Metadata = {
  title: "헬퍼 매칭 플랫폼 · 정상화 MVP 데모",
  description: "헬퍼 등록 · 요청·매칭 · 거래완료·리뷰 · 관리자 CRUD 정상화 사이클 MVP 데모",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <DemoShell>{children}</DemoShell>
    </DemoProvider>
  );
}
