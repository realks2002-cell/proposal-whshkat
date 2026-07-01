import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "제안서 | 대학 발전기금 전자 기부약정서",
  description: "태블릿 기반 전자 기부약정서 작성 · 전자 서명 · PDF 자동 생성 PWA 구축 제안서.",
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
