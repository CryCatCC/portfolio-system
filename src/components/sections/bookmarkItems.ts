import type { BookmarkItem, BookmarkTone } from "@/components/Bookmarks";
import type { CaseSummary } from "@/lib/cases";

// Колір закладки проєкту за адресою кейса. Невідома адреса отримує нейтральну закладку.
const tones: Record<string, BookmarkTone> = {
  "flower-shop": "flower",
  recipes: "recipes",
  "cultural-map": "map",
};

// Короткі назви закладок з макета: назви кейсів довші й не вмістилися б у рядок закладок.
// Невідома адреса бере назву кейса до двокрапки.
const names: Record<string, string> = {
  "flower-shop": "Flower Shop",
  recipes: "Recipes",
  "cultural-map": "Cultural Map",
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
      // «03. Cultural Map»: номер за полем порядку і коротка назва.
      label: `${String(item.order).padStart(2, "0")}. ${names[item.slug] ?? item.title.split(":")[0]}`,
      href: `/work/${item.slug}`,
      tone: tones[item.slug] ?? ("line" as const),
    })),
    { label: "Contact", href: `${prefix}#contact`, tone: "line" },
  ];
}
