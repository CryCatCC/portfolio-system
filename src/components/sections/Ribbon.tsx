"use client";

import { usePathname } from "next/navigation";
import { useHash } from "@/components/useHash";

/** Сторінки журналу по порядку: номер у стрічці береться з позиції в цьому списку. */
const pages = [
  { id: "cover", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

/** Нижня журнальна стрічка. Постійна на всіх сторінках, замінює футер; останній напис показує поточну сторінку. */
export function Ribbon() {
  const hash = useHash();
  const pathname = usePathname();
  // Адреси /work і /work/<кейс> належать сторінці «Work», решта сторінок журналу живуть на `/` за хешем.
  const id = pathname.startsWith("/work") ? "work" : hash;
  const index = Math.max(
    0,
    pages.findIndex((page) => page.id === id),
  );
  const current = pages[index];

  return (
    <footer
      id="ribbon"
      className="flex w-full items-center justify-between gap-4 py-4 text-caption lg:py-8 uppercase text-ink-muted"
    >
      <span>© 2026 Tetiana CH</span>
      <span className="hidden md:inline">Digital design / Selected work</span>
      <span aria-live="polite">
        {String(index + 1).padStart(2, "0")} — {current.label}
      </span>
    </footer>
  );
}
