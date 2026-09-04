import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "제안서 | 총판 정산 시스템",
  description: "출고량 기반 총판·대리점 수당 정산 시스템. 신규 구축 제안서.",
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
