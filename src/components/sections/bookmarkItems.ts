import type { BookmarkItem } from "@/components/Bookmarks";

const soon = "Coming soon.";

/** Закладки журналу. Сторінок проєктів на цьому етапі немає, тому закладки вимкнені. */
export const bookmarkItems: BookmarkItem[] = [
  { label: "About", href: "#about", tone: "line" },
  { label: "01. Flower Shop", href: "#flower-shop", tone: "flower", disabled: true, disabledReason: soon },
  { label: "02. Recipes", href: "#recipes", tone: "recipes", disabled: true, disabledReason: soon },
  { label: "03. Cultural Map", href: "#cultural-map", tone: "map", disabled: true, disabledReason: soon },
  { label: "Contact", href: "#contact", tone: "line" },
];
