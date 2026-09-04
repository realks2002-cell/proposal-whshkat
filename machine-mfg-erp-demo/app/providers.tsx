"use client";

import { StoreProvider, useStore } from "@/lib/store";
import { Shell } from "@/components/shell";
import { PageSkeleton } from "@/components/ui";

function Gate({ children }: { children: React.ReactNode }) {
  const { ready, error } = useStore();
  return (
    <Shell>
      {error && (
        <div className="mb-4 rounded-[5px] border border-[#F2C9C9] bg-danger-soft px-3 py-2 text-[12px] font-semibold text-danger">
          {error}
        </div>
      )}
      {ready ? children : <PageSkeleton />}
    </Shell>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <Gate>{children}</Gate>
    </StoreProvider>
  );
}
