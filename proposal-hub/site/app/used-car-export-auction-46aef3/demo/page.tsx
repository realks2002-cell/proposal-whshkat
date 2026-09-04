"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DemoProvider, useDemo } from "@/lib/demo-uce/store";
import { Shell } from "@/components/demo-uce/shell";
import { ConsumerView } from "@/components/demo-uce/consumer";
import { BuyerView } from "@/components/demo-uce/buyer";
import { SalesView } from "@/components/demo-uce/sales";
import { AdminView } from "@/components/demo-uce/admin";

function RoleRouter() {
  const { state } = useDemo();
  const reduce = useReducedMotion();

  return (
    <Shell>
      <motion.div
        key={state.role}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {state.role === "consumer" ? <ConsumerView /> : null}
        {state.role === "buyer" ? <BuyerView /> : null}
        {state.role === "sales" ? <SalesView /> : null}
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
