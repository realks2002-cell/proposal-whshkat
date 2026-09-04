"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DemoProvider, useDemo } from "@/lib/demo/store";
import { Shell } from "@/components/demo/shell";
import { ConsumerView } from "@/components/demo/consumer";
import { BuyerView } from "@/components/demo/buyer";
import { SalesView } from "@/components/demo/sales";
import { AdminView } from "@/components/demo/admin";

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
