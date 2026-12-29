import Link from "next/link";

export type BookmarkTone = "line" | "flower" | "recipes" | "map";

export type BookmarkItem = {
  /** Текст закладки, наприклад «01. Flower Shop». */
  label: string;
  /** Куди веде закладка: сторінка або якір на секцію. */
  href: string;
  /** Колір закладки: `line` для About і Contact, решта для проєктів. */
  tone: BookmarkTone;
  /** Вимикає закладку через `aria-disabled`: вона лишається в порядку Tab, але нікуди не веде. */
  disabled?: boolean;
  /** Пояснення, чому закладка недоступна. Читається скрінрідером через `aria-describedby`. */
  disabledReason?: string;
};

export type BookmarksProps = {
  /** Закладки зліва направо. */
  items: BookmarkItem[];
  /** Адреса активної закладки. Вона виступає вище за інші й має `aria-current="page"`. */
  activeHref?: string;
  /** Підпис навігації для скрінрідера. */
  label?: string;
  className?: string;
};

const tones: Record<BookmarkTone, string> = {
  line: "bg-line text-ink hover:bg-surface",
  flower: "bg-project-flower text-canvas",
  recipes: "bg-project-recipes text-canvas",
  map: "bg-project-map text-canvas",
};

const base =
  "block whitespace-nowrap px-2 pb-2 text-tab transition-all motion-reduce:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Закладки журналу: навігація між сторінками-розділами. Висота рядка фіксована, тому активна чи наведена закладка не зсуває те, що під нею. На вузькому екрані прокручуються вбік. */
export function Bookmarks({ items, activeHref, label = "Sections", className = "" }: BookmarksProps) {
  return (
    <nav aria-label={label} className={`overflow-x-auto ${className}`.trim()}>
      <ul className="flex h-11 items-end gap-2">
        {items.map((item) => {
          const active = item.href === activeHref;
          const reasonId = `${item.href.replace(/[^a-z0-9]/gi, "")}-reason`;
          return (
            <li key={item.href} className="shrink-0 grow">
              {item.disabled ? (
                <>
                  <span
                    role="link"
                    tabIndex={0}
                    aria-disabled="true"
                    aria-describedby={item.disabledReason ? reasonId : undefined}
                    className={`${base} pt-2 bg-line text-ink-muted cursor-not-allowed`}
                  >
                    {item.label}
                  </span>
                  {item.disabledReason && (
                    <span id={reasonId} className="sr-only">
                      {item.disabledReason}
                    </span>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${base} ${active ? "pt-4" : "pt-2 hover:pt-3 motion-reduce:hover:pt-2"} ${tones[item.tone]}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
