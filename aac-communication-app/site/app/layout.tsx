import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "제안서 | AAC 보완대체의사소통 앱 MVP",
  description: "그림 아이콘을 눌러 문장을 만들고, 기기가 한국어로 대신 말해주는 AAC 소통 앱. Android · iOS 크로스플랫폼 MVP 구축 제안서.",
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
