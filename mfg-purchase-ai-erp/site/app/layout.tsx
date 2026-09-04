import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "제안서 | AI 기반 제조 구매/재고 관리 및 통계 대시보드",
  description: "통신장비 제조사의 엑셀 기반 구매·재고 데이터를 통합해 BOM·발주·재고를 자동 연계하고, 표준/실행 원가(MC)를 비교분석하며, AI 자연어 질의로 구매 데이터를 조회하는 B2B 어드민 시스템. 신규 구축 제안서.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@latest/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
