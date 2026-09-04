"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// 폰 스크린(#phone-screen) 영역에 정확히 겹치는 오버레이.
// 데스크톱 폰 프레임에서 fixed가 화면 전체를 덮는 문제를 막고, 모바일에선 전체화면이 된다.
export function PhoneOverlay({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  const [rect, setRect] = useState<{ top: number; left: number; width: number; height: number } | null>(null);

  useEffect(() => {
    const el = document.getElementById("phone-screen");
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
    };
    update();
    window.addEventListener("resize", update);
    const prev = el.style.overflow;
    el.style.overflow = "hidden"; // 시트 열린 동안 뒤 스크롤 잠금
    return () => {
      window.removeEventListener("resize", update);
      el.style.overflow = prev;
    };
  }, []);

  if (typeof document === "undefined" || !rect) return null;

  return createPortal(
    <div
      style={{ position: "fixed", top: rect.top, left: rect.left, width: rect.width, height: rect.height }}
      className="z-50 flex items-end justify-center overflow-hidden"
    >
      <div className="fade-in absolute inset-0 bg-ink/45" onClick={onClose} />
      {children}
    </div>,
    document.body,
  );
}
