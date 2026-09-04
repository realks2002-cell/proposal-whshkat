"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

type Toast = { id: number; text: string };

const Ctx = createContext<(text: string) => void>(() => {});

export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<Toast[]>([]);

  const push = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setList((l) => [...l, { id, text }]);
    setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), 2800);
  }, []);

  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed right-5 bottom-5 z-50 flex flex-col gap-2">
        {list.map((t) => (
          <div
            key={t.id}
            className="fade-up pointer-events-auto flex items-center gap-2.5 rounded-[5px] border border-[#D7D7D7] bg-white px-3.5 py-2.5 shadow-lg"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span className="text-[13px] text-[#091413]">{t.text}</span>
            <button
              onClick={() => setList((l) => l.filter((x) => x.id !== t.id))}
              className="ml-1 rounded-[5px] p-0.5 text-[#9CA3AF] hover:bg-[#F5F5F5]"
              aria-label="닫기"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
