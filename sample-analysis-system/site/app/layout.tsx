import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "시료 분석 관제 시스템 구축 제안서",
  description:
    "전국 검사소 시료 분석 결과를 실시간 취합하는 중앙 관제 대시보드와 시료 한 건마다 접수→결과완료 상태를 추적하는 정보관리시스템 구축 제안서. Next.js · Supabase 기반.",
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
