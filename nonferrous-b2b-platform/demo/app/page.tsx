"use client";

import { useState } from "react";
import { Building2, RotateCcw, Store, Warehouse } from "lucide-react";
import { DemoProvider, useDemo } from "@/lib/demo-store";
import { BuyerView } from "@/components/demo/buyer-view";
import { SellerView } from "@/components/demo/seller-view";
import { AdminView } from "@/components/demo/admin-view";
import { cn } from "@/lib/utils";

type Role = "buyer" | "seller" | "admin";

const ROLES: { k: Role; label: string; icon: React.ReactNode }[] = [
  { k: "buyer", label: "구매자", icon: <Store size={14} /> },
  { k: "seller", label: "판매자", icon: <Warehouse size={14} /> },
  { k: "admin", label: "운영자", icon: <Building2 size={14} /> },
];

function Shell() {
  const [role, setRole] = useState<Role>("buyer");
  const { reset } = useDemo();

  return (
    <div className="min-h-screen bg-[#F7F7FA]">
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-[5px] bg-primary text-[12px] font-bold text-white">
              NF
            </div>
            <span className="text-[15px] font-bold tracking-tight text-ink">
              비철 거래소
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-[5px] border border-line bg-white p-0.5">
              {ROLES.map((r) => (
                <button
                  key={r.k}
                  onClick={() => setRole(r.k)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-[5px] px-2.5 py-1.5 text-[12px] font-semibold transition-colors sm:px-3.5 sm:text-[13px]",
                    role === r.k
                      ? "bg-primary text-white"
                      : "text-muted hover:bg-soft hover:text-ink"
                  )}
                >
                  {r.icon}
                  <span>{r.label}</span>
                </button>
              ))}
            </div>
            <button
              onClick={reset}
              aria-label="초기화"
              className="rounded-[5px] border border-line bg-white p-2 text-muted transition-colors hover:bg-soft hover:text-ink"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>
      </header>

      {role === "buyer" ? <BuyerView /> : null}
      {role === "seller" ? <SellerView /> : null}
      {role === "admin" ? <AdminView /> : null}
    </div>
  );
}

export default function Page() {
  return (
    <DemoProvider>
      <Shell />
    </DemoProvider>
  );
}
