"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@/lib/gsap";
import { playIntro } from "@/lib/intro";

/** Запускає вихід першого екрана для самостійних сторінок (`/work`, кейси). Сторінки журналу запускає `Magazine`. */
export function IntroScope({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const mm = playIntro(ref.current);
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  );
}
