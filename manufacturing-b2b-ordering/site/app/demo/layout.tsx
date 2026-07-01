import type { Metadata } from "next";
import { DemoProvider } from "@/lib/demo/store";
import { DemoShell } from "@/components/demo/shell";

export const metadata: Metadata = {
  title: "동일산업 그룹 통합구매 플랫폼 · MVP 데모",
  description: "전국 계열사 구매요청 → 본사 구매팀 통합 집계·발주 · 계열사별 단가 · ERP 업로드용 엑셀 자동 생성 MVP 데모",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <DemoShell>{children}</DemoShell>
    </DemoProvider>
  );
}
