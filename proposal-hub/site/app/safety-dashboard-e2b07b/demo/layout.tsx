import type { Metadata } from "next";
import { DemoShell } from "@/components/demo-safety/shell";
import { DemoProvider } from "@/lib/demo-safety/store";

export const metadata: Metadata = {
  title: "안전관리 통합 대시보드 — 데모",
  description: "현장별 안전지표 집계 · 엑셀 업로드 검증 · 표준코드 정규화 데모",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <DemoShell>{children}</DemoShell>
    </DemoProvider>
  );
}
