import { createReader } from "@keystatic/core/reader";
import { draftMode } from "next/headers";
import keystaticConfig from "../../keystatic.config";
import { toRenderableTree } from "./caseMarkdoc";
import { imageSizeOf } from "./imageSize";

const reader = createReader(process.cwd(), keystaticConfig);

/** Кейс без тексту: усе, що потрібно для картки в списку і для шапки сторінки. */
export type CaseSummary = {
  /** Адреса кейса: частина шляху `/work/<slug>` і назва файлу в `content/work`. */
  slug: string;
  title: string;
  role: string;
  year: number;
  order: number;
  tags: readonly string[];
  summary: string;
  cover: { src: string; width: number; height: number };
  coverAlt: string;
  ogImage: string | null;
};

/**
 * Опубліковані кейси за порядком (поле `order`).
 *
 * Єдине місце, де відсікаються чернетки: усі сторінки сайту беруть кейси лише звідси або з `getCase`.
 * Кейс з увімкненою галочкою `draft` сюди не потрапляє: його немає ні в списку, ні в `generateStaticParams`.
 *
 * `"use cache"`: Next вважає читання файлів некешованими даними, а без кешу сторінка не збереться статично.
 * Наслідок: змінений в адмінці кейс видно на сайті після перезапуску `npm run dev` або нової збірки.
 */
export async function getVisibleCases(): Promise<CaseSummary[]> {
  "use cache";
  const all = await reader.collections.work.all();
  return all
    .filter(({ entry }) => !entry.draft)
    .map(({ slug, entry }) => ({
      slug,
      title: entry.slug,
      role: entry.role,
      year: entry.year ?? 0,
      order: entry.order ?? 0,
      tags: entry.tags,
      summary: entry.summary,
      cover: { src: entry.cover ?? "", ...imageSizeOf(entry.cover ?? "") },
      coverAlt: entry.coverAlt,
      ogImage: entry.ogImage,
    }))
    .sort((a, b) => a.order - b.order);
}

/**
 * Кейс з текстом за адресою, або `null`, якщо такого немає чи він у чернетках (тоді сторінка дає «не знайдено»).
 *
 * Виняток: у режимі превʼю чернеток (`draftMode`, його вмикає лише власниця через `/api/preview`)
 * чернетка повертається. `draftMode().isEnabled` можна читати всередині `"use cache"`, а коли превʼю
 * ввімкнене, Next не бере результат із кешу, тож чернетка завжди свіжа.
 * Списки (`getVisibleCases`) чернеток не містять ніколи, навіть у превʼю.
 */
export async function getCase(slug: string) {
  "use cache";
  const { isEnabled: preview } = await draftMode();
  const entry = await reader.collections.work.read(slug);
  if (!entry || (entry.draft && !preview)) return null;
  const { node } = await entry.content();
  return {
    slug,
    isDraft: entry.draft,
    preview,
    title: entry.slug,
    role: entry.role,
    year: entry.year ?? 0,
    tags: entry.tags,
    summary: entry.summary,
    cover: { src: entry.cover ?? "", ...imageSizeOf(entry.cover ?? "") },
    coverAlt: entry.coverAlt,
    ogImage: entry.ogImage,
    body: toRenderableTree(node),
  };
}
