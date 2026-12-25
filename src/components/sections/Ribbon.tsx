"use client";

import Link from "next/link";
import { useHash } from "@/components/useHash";
import { currentPageId, navItems } from "./navItems";

/** Сторінки журналу по порядку: номер у стрічці береться з позиції в цьому списку. */
const pages = [
  { id: "cover", label: "Home" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** Нижня журнальна стрічка. Постійна на всіх сторінках, замінює футер; останній напис показує поточну сторінку. */
export function Ribbon() {
  const hash = useHash();
  const index = Math.max(
    0,
    pages.findIndex((page) => page.id === hash),
  );
  const current = pages[index];

  return (
    <footer
      id="ribbon"
      className="flex w-full items-center justify-between gap-4 py-4 text-caption lg:py-8 uppercase text-ink-muted"
    >
      <span>© 2026 Tetiana CH</span>
      <nav aria-label="Footer">
        <ul className="flex gap-4">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={item.id === currentPageId(hash) ? "page" : undefined}
                className="-my-2 block py-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <span className="hidden lg:inline">Digital design / Selected work</span>
      <span aria-live="polite">
        {String(index + 1).padStart(2, "0")} — {current.label}
      </span>
    </footer>
  );
}
