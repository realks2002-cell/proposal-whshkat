import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KIS 정산·지급대행 백오피스 · 구축 제안서",
  description: "KIS 결제망 단말기 결제 데이터를 수집해 가맹점별 수수료를 공제하고 지급 정산금을 자동 산출, KIS 송금 요청용 엑셀까지 출력하는 관리자 전용 백오피스 구축 제안서",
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
