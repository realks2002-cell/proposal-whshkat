import type { Metadata } from "next";
import "./demo-sferp.css";
import { Shell } from "@/components/demo-sferp/shell";
import { ToastProvider } from "@/components/demo-sferp/toast";

export const metadata: Metadata = {
  title: "SafeCheck · 산업안전 점검 대행 ERP 데모",
  description: "일정 배정 · 현장 보고서 작성 · 전자서명 · 승인 워크플로 · 서식 PDF 자동 생성",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="sferp-demo">
      <ToastProvider>
        <Shell>{children}</Shell>
      </ToastProvider>
    </div>
  );
}
