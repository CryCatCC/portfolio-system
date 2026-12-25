"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Button } from "@/components/Button";
import { LanguageSwitch, type Language } from "@/components/LanguageSwitch";
import { useHash } from "@/components/useHash";
import { currentPageId, navItems } from "./navItems";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Шапка журналу: ім'я, пункти, мова, «Let's talk». Постійна на всіх сторінках.
 * На 375 і 768 пункти ховаються в меню за кнопкою (патерн disclosure), на 1024 і 1440 стоять у рядок.
 * Поточну сторінку визначає хеш адреси, бо сторінки журналу живуть на одній адресі `/`.
 */
export function Nav() {
  const hash = useHash();
  const page = currentPageId(hash);
  const [language, setLanguage] = useState<Language>("en");

  // Меню відкрите, поки не змінився хеш: нова сторінка закриває його без ефекту.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === hash;
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Escape закриває відкрите меню, де б не стояв фокус, і повертає фокус на кнопку.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenedAt(null);
      buttonRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Будь-яке посилання всередині меню закриває його, зокрема пункт поточної сторінки.
  function onMenuClick(event: MouseEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("a")) setOpenedAt(null);
  }

  return (
    <header
      id="nav"
      className="relative z-10 flex w-full items-center justify-between gap-4 py-4 lg:py-8"
    >
      <Link
        href="/"
        aria-current={page === "cover" ? "page" : undefined}
        className={`text-label text-ink ${focusRing}`}
      >
        TETIANA CH
      </Link>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpenedAt(open ? null : hash)}
        className={`group inline-flex cursor-pointer items-center justify-center rounded-control border border-ink p-3 text-ink transition-colors hover:bg-surface lg:hidden ${focusRing}`}
      >
        <span className="sr-only">Menu</span>
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 group-aria-expanded:hidden" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 6h14M3 10h14M3 14h14" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 20 20" className="hidden size-5 group-aria-expanded:block" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="m5 5 10 10M15 5 5 15" />
        </svg>
      </button>

      <div
        id="site-menu"
        onClick={onMenuClick}
        className={`${open ? "flex" : "hidden lg:flex"} absolute inset-x-0 top-full flex-col gap-4 border border-line bg-surface p-4 lg:static lg:ml-auto lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}
      >
        <nav aria-label="Main">
          <ul className="flex flex-col lg:flex-row lg:gap-6">
            {navItems.map((item) => {
              const active = item.id === page;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 text-label underline-offset-8 hover:text-ink lg:py-2 ${
                      active ? "text-ink underline decoration-2" : "text-ink-muted"
                    } ${focusRing}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <LanguageSwitch value={language} onChange={setLanguage} />
        <Button href="/#contact" arrow>
          Let&apos;s talk
        </Button>
      </div>
    </header>
  );
}
