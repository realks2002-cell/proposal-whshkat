export function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-[344px] shrink-0">
      <div className="rounded-[34px] border-[9px] border-[#111] bg-[#111] shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
        <div className="relative h-[688px] w-[326px] overflow-hidden rounded-[26px] bg-white">
          <div className="absolute left-1/2 top-1.5 z-30 h-[18px] w-[92px] -translate-x-1/2 rounded-full bg-[#111]" />
          <div className="h-full overflow-y-auto overscroll-contain">{children}</div>
        </div>
      </div>
    </div>
  );
}
