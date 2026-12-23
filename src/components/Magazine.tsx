"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

export type MagazinePage = {
  /** Збігається з `id` сторінки й хешем в адресі (`about` для `#about`). */
  id: string;
  content: ReactNode;
};

export type MagazineProps = {
  /** Сторінки по порядку. Перша показується, коли хешу немає або він невідомий. */
  pages: MagazinePage[];
};

// Next міняє адресу через history.pushState, а на нього браузер подію не шле:
// без цього клік по закладці змінив би хеш, але не сторінку. Next викликає його
// всередині useInsertionEffect, де не можна оновлювати стан, тому сповіщаємо пізніше.
function subscribe(onChange: () => void) {
  const { pushState, replaceState } = window.history;
  window.history.pushState = function (...args) {
    pushState.apply(this, args);
    queueMicrotask(onChange);
  };
  window.history.replaceState = function (...args) {
    replaceState.apply(this, args);
    queueMicrotask(onChange);
  };
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.history.pushState = pushState;
    window.history.replaceState = replaceState;
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

const getHash = () => window.location.hash.slice(1);
const getServerHash = () => "";

/** Каркас журналу: показує одну сторінку, яку обирає хеш в адресі. Інші сторінки лишаються в розмітці прихованими, тому їхні `id` існують завжди. */
export function Magazine({ pages }: MagazineProps) {
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
  const activeId = pages.some((page) => page.id === hash) ? hash : pages[0].id;

  const previousId = useRef(activeId);
  useEffect(() => {
    if (previousId.current !== activeId) {
      previousId.current = activeId;
      window.scrollTo(0, 0);
    }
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
