import type { Metadata } from "next";
import "./demo-mfg.css";
import { AdminShell } from "@/components/demo-mfg/admin-shell";
import { ToastProvider } from "@/components/demo-mfg/toast";

export const metadata: Metadata = {
  title: "SIGMA MPC · 구매·원가 통합 관리 시스템 데모",
  description:
    "BOM·구매정보·발주·재고·MC 원가분석·AI 자연어 질의를 통합한 제조 구매관리 시스템 데모",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mfg-demo">
      <ToastProvider>
        <AdminShell>{children}</AdminShell>
      </ToastProvider>
    </div>
  );
}
