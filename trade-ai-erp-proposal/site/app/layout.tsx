import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "제안서 | AI 무역·수출입 통합 ERP",
  description: "엑셀·이메일로 흩어진 무역 업무를 하나로 잇고, 다국어 메일을 AI가 자동 처리하는 무역·수출입 통합 ERP 신규 구축 제안서.",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800;900&family=Noto+Serif+KR:wght@500;600;700;900&display=swap"
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
