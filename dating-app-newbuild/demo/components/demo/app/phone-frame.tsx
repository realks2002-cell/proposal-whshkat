"use client";

export const SCREEN_W = 344;
export const SCREEN_H = 688;

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center">
      <div
        className="relative rounded-[38px] border border-[#2B2233] bg-[#1A1523] p-[10px] shadow-[0_28px_70px_-24px_rgba(26,21,35,0.5)]"
        style={{ width: SCREEN_W + 20 }}
      >
        <div
          className="relative overflow-hidden rounded-[30px] bg-white"
          style={{ width: SCREEN_W, height: SCREEN_H }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function StatusBar({ dark }: { dark?: boolean }) {
  const c = dark ? "text-white" : "text-ink";
  return (
    <div
      className={`flex h-[34px] shrink-0 items-center justify-between px-5 text-[11px] font-semibold ${c}`}
    >
      <span>9:41</span>
      <div className="flex items-center gap-1">
        <span className="inline-block h-[7px] w-[4px] rounded-[1px] bg-current opacity-40" />
        <span className="inline-block h-[9px] w-[4px] rounded-[1px] bg-current opacity-60" />
        <span className="inline-block h-[11px] w-[4px] rounded-[1px] bg-current opacity-80" />
        <span className="ml-1.5 inline-block h-[9px] w-[17px] rounded-[3px] border border-current opacity-80" />
      </div>
    </div>
  );
}

export function AppBar({
  title,
  left,
  right,
}: {
  title: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex h-[52px] shrink-0 items-center gap-2 border-b border-line bg-white px-3">
      <div className="flex w-[44px] items-center">{left}</div>
      <div className="flex-1 truncate text-center text-[16px] font-bold tracking-tight text-ink">
        {title}
      </div>
      <div className="flex w-[44px] items-center justify-end">{right}</div>
    </div>
  );
}
