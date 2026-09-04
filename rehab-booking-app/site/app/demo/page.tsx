"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DemoProvider, useDemo } from "@/lib/demo/store";
import { Shell } from "@/components/demo/shell";
import { CustomerView } from "@/components/demo/customer";
import { TeacherView } from "@/components/demo/teacher";
import { AdminView } from "@/components/demo/admin";
import { PhoneFrame } from "@/components/demo/phone-frame";
import { CalendarDays, ClipboardList, Home, MessageCircle, User, Wallet } from "lucide-react";

const CUSTOMER_TABS = [
  { icon: Home, label: "홈" },
  { icon: CalendarDays, label: "예약" },
  { icon: ClipboardList, label: "기록" },
  { icon: MessageCircle, label: "채팅" },
  { icon: User, label: "마이" },
];
const TEACHER_TABS = [
  { icon: CalendarDays, label: "예약" },
  { icon: ClipboardList, label: "기록" },
  { icon: Wallet, label: "정산" },
  { icon: MessageCircle, label: "채팅" },
  { icon: User, label: "마이" },
];

function RoleRouter() {
  const { state, hydrated } = useDemo();
  const reduce = useReducedMotion();

  if (!hydrated) {
    return (
      <Shell>
        <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted">불러오는 중…</div>
      </Shell>
    );
  }

  return (
    <Shell>
      <motion.div
        key={state.role}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {state.role === "customer" ? (
          <PhoneFrame tabs={CUSTOMER_TABS} activeTab={1}>
            <CustomerView />
          </PhoneFrame>
        ) : null}
        {state.role === "teacher" ? (
          <PhoneFrame tabs={TEACHER_TABS} activeTab={0}>
            <TeacherView />
          </PhoneFrame>
        ) : null}
        {state.role === "admin" ? <AdminView /> : null}
      </motion.div>
    </Shell>
  );
}

export default function DemoPage() {
  return (
    <DemoProvider>
      <RoleRouter />
    </DemoProvider>
  );
}
