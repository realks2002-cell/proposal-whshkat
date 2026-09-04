import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORMFACTORY 백엔드 구축 제안서",
  description: "완성된 프론트엔드에 REST API · PostgreSQL · AWS S3 백엔드를 무손상으로 이어붙이는 신규 구축 제안서.",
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
