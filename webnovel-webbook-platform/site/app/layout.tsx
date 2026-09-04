import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "제안서 | 인터랙티브 웹소설 웹북 플랫폼",
  description: "텍스트·삽화·음악이 하나로 흐르는 인터랙티브 웹소설 웹북 플랫폼 신규 구축 제안서.",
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
