import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Shell } from "@/components/shell";

export const metadata: Metadata = {
  title: "DUST MONITOR · 비산먼지 실시간 모니터링",
  description: "PMS7003 · BME280 센서 측정값 수집·조회 시스템",
};
export const viewport: Viewport = { themeColor: "#16325C", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="antialiased">
      <head>
        <link rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@latest/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
      </head>
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
