import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "플랜지 수주·재고 관리 웹 시스템 · 구축 제안서",
  description: "100여 개 수기 엑셀을 대체해, 웹 입력 → 구글 스프레드시트 실시간 자동 반영으로 수주·수입·재고를 자동 연산하는 가벼운 사내 시스템 구축 제안서",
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
