import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "리핏 재활예약 | 예약 · 정산 데모",
  description: "재활·운동 센터 고객과 치료사를 잇는 예약·정산 플랫폼 데모.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
