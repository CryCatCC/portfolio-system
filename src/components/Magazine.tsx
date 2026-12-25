"use client";

import { useEffect, type ReactNode } from "react";
import { useHash } from "./useHash";

export type MagazinePage = {
  /** Збігається з `id` сторінки й хешем в адресі (`about` для `#about`). */
  id: string;
  content: ReactNode;
};

export type MagazineProps = {
  /** Сторінки по порядку. Перша показується, коли хешу немає або він невідомий. */
  pages: MagazinePage[];
};

/** Каркас журналу: показує одну сторінку, яку обирає хеш в адресі. Інші сторінки лишаються в розмітці прихованими, тому їхні `id` існують завжди. */
export function Magazine({ pages }: MagazineProps) {
  const hash = useHash();
  const activeId = pages.some((page) => page.id === hash) ? hash : pages[0].id;

  // Next після завантаження прокручує сторінку до якоря (`#about`) і ховає шапку на вузькому екрані.
  // Тому при кожній зміні сторінки, зокрема першій, повертаємось нагору після цієї прокрутки.
  useEffect(() => {
    const timer = window.setTimeout(() => window.scrollTo(0, 0), 100);
    return () => window.clearTimeout(timer);
  }, [activeId]);

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      {pages.map((page) => (
        <div key={page.id} hidden={page.id !== activeId} className="flex min-h-0 flex-1 flex-col">
          {page.content}
        </div>
      ))}
    </main>
  );
}
