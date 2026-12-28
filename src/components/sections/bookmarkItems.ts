import type { BookmarkItem, BookmarkTone } from "@/components/Bookmarks";
import type { CaseSummary } from "@/lib/cases";

// Колір закладки проєкту за адресою кейса. Невідома адреса отримує нейтральну закладку.
const tones: Record<string, BookmarkTone> = {
  "flower-shop": "flower",
  recipes: "recipes",
  "cultural-map": "map",
};

/**
 * Закладки журналу: About, по одній закладці на кожен опублікований кейс, Contact.
 * Чернетки закладки не мають, бо `cases` містить лише опубліковані кейси.
 *
 * `from`: на головній About і Contact перемикають сторінки журналу за хешем (`#about`),
 * зі сторінки кейса ті самі закладки мусять вести на головну (`/#about`).
 */
export function getBookmarkItems(cases: CaseSummary[], from: "home" | "case" = "home"): BookmarkItem[] {
  const prefix = from === "case" ? "/" : "";
  return [
    { label: "About", href: `${prefix}#about`, tone: "line" },
    ...cases.map((item) => ({
      // «03. Cultural Map»: номер за полем порядку, назва до двокрапки.
      label: `${String(item.order).padStart(2, "0")}. ${item.title.split(":")[0]}`,
      href: `/work/${item.slug}`,
      tone: tones[item.slug] ?? ("line" as const),
    })),
    { label: "Contact", href: `${prefix}#contact`, tone: "line" },
  ];
}
