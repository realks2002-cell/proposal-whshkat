import type { Metadata } from "next";
import "./brand.css";
import { TopNav } from "@/components/demo-brand/ui";

export const metadata: Metadata = {
  title: "오늘의 고전 · 브랜드 디자인 시스템 데모",
  description: "Modern Light 브랜드 디자인 시스템으로 만든 구독형 콘텐츠 서비스 데모",
};

export default function BrandDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="brand-demo min-h-svh bg-white">
      <TopNav />
      {children}
    </div>
  );
}
