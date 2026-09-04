"use client";

import { LayoutDashboard, UserCheck, ClipboardList, Wallet, MessageSquareQuote, Pill } from "lucide-react";
import { Shell } from "@/components/demo/desk/shell";

const ITEMS = [
  { href: "/admin", label: "대시보드", icon: LayoutDashboard },
  { href: "/admin/doctors", label: "의사 회원 관리", icon: UserCheck },
  { href: "/admin/consults", label: "상담 관리", icon: ClipboardList },
  { href: "/admin/payments", label: "결제 · 정산", icon: Wallet },
  { href: "/admin/reviews", label: "후기 관리", icon: MessageSquareQuote },
  { href: "/admin/ingredients", label: "처방 가능 성분", icon: Pill },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell items={ITEMS} badge="관" name="마스터 관리자" role="운영팀">
      {children}
    </Shell>
  );
}
