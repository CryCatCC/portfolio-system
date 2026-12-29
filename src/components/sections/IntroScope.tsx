"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@/lib/gsap";
import { playIntro } from "@/lib/intro";
import { setupReveal } from "@/lib/reveal";

/** Запускає вихід першого екрана й появу при скролі для самостійних сторінок (`/work`, кейси). Сторінки журналу запускає `Magazine`. */
export function IntroScope({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const intro = playIntro(ref.current);
      const reveal = setupReveal(ref.current, 0.5);
      return () => {
        intro.revert();
        reveal.revert();
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  );
}
