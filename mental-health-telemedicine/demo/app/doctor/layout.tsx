"use client";

import { LayoutDashboard, CalendarCheck, PhoneCall, FileSignature, Users } from "lucide-react";
import { Shell } from "@/components/demo/desk/shell";

const ITEMS = [
  { href: "/doctor", label: "오늘 일정", icon: LayoutDashboard },
  { href: "/doctor/schedule", label: "예약 관리", icon: CalendarCheck },
  { href: "/doctor/consult", label: "상담 진행", icon: PhoneCall },
  { href: "/doctor/prescribe", label: "처방전 발급", icon: FileSignature },
  { href: "/doctor/patients", label: "환자 상담 이력", icon: Users },
];

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell items={ITEMS} badge="김" name="김서윤 원장" role="마음결정신건강의학과의원">
      {children}
    </Shell>
  );
}
