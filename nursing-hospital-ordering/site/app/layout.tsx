import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "제안서 | 요양병원 전용 B2B 발주 플랫폼",
  description: "병원별 맞춤 단가 자동 계산과 본사 ERP 엑셀 양방향 연동을 갖춘 폐쇄형 B2B 발주·커머스 플랫폼 구축 제안서.",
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
