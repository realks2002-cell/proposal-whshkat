import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "제안서 | GA 수수료·시책 통합 정산/대사 시스템",
  description: "30개 원수사의 제각각 엑셀을 자동 매핑해 하나의 마스터 정산으로 통합하고, 시책 룰엔진과 원수사 지급액 대사를 자동 처리하는 GA 정산 자동화 백오피스 구축 제안서.",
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
