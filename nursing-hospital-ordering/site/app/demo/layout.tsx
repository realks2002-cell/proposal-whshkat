import type { Metadata } from "next";
import { DemoProvider } from "@/lib/demo/store";
import { DemoShell } from "@/components/demo/shell";

export const metadata: Metadata = {
  title: "요양병원 B2B 발주 플랫폼 · MVP 데모",
  description: "병원별 맞춤단가 발주 · 통합 관리자 · ERP 엑셀 양방향 연동 MVP 데모",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <DemoShell>{children}</DemoShell>
    </DemoProvider>
  );
}
