import { DemoProvider } from "@/lib/demo/store";
import { DemoShell } from "@/components/demo/shell";

export const metadata = {
  title: "TradeCore ERP — 무역/수출입 통합관리 데모",
  description: "AI 기반 무역 ERP 동작 데모. 견적·발주·선적·AI 메일 자동화·자연어 검색.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <DemoShell>{children}</DemoShell>
    </DemoProvider>
  );
}
