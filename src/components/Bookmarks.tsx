import Link from "next/link";

export type BookmarkTone = "line" | "flower" | "recipes" | "map";

export type BookmarkItem = {
  /** Текст закладки, наприклад «01. Flower Shop». */
  label: string;
  /** Куди веде закладка: сторінка або якір на секцію. */
  href: string;
  /** Колір закладки: `line` для About і Contact, решта для проєктів. */
  tone: BookmarkTone;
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
  "block whitespace-nowrap px-2 pb-2 text-tab transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Закладки журналу: навігація між сторінками-розділами. Висота рядка фіксована, тому активна чи наведена закладка не зсуває те, що під нею. На вузькому екрані прокручуються вбік. */
export function Bookmarks({ items, activeHref, label = "Sections", className = "" }: BookmarksProps) {
  return (
    <nav aria-label={label} className={`overflow-x-auto ${className}`.trim()}>
      <ul className="flex h-11 items-end gap-2">
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href} className="shrink-0 grow">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`${base} ${active ? "pt-4" : "pt-2 hover:pt-3"} ${tones[item.tone]}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
