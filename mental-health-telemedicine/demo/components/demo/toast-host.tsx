"use client";

import { useDemo } from "@/lib/demo/store";
import { Toast } from "./ui";

export function ToastHost() {
  const { toast } = useDemo();
  return <Toast message={toast} />;
}
