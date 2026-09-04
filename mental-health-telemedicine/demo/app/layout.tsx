import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { DemoProvider } from "@/lib/demo/store";
import { RoleSwitcher } from "@/components/demo/role-switcher";
import { ToastHost } from "@/components/demo/toast-host";

export const metadata: Metadata = {
  title: "마음결 · 정신과 비대면 상담",
  description: "정신과 상담 특화 비대면 진료 서비스",
};

export const viewport: Viewport = {
  themeColor: "#0E7490",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@latest/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <DemoProvider>
          <RoleSwitcher />
          <main>{children}</main>
          <ToastHost />
        </DemoProvider>
        <Analytics />
      </body>
    </html>
  );
}
