import type { Metadata } from "next";

/** Адреса живого сайту. З неї `metadataBase` робить повні адреси картинок для шерингу. */
export const SITE_URL = "https://portfolio-system-six-rho.vercel.app/";

const SITE_NAME = "Tetiana CH";

export type SeoImage = { url: string; width: number; height: number; alt: string };

/** Спільна картинка для шерингу: її показують сторінки й кейси без власної. Лежить у `public/`. */
export const DEFAULT_OG_IMAGE: SeoImage = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Tetiana CH, junior UI/UX designer: portfolio",
};

type PageSeo = {
  title: string;
  description: string;
  /** Картинка для шерингу цієї сторінки. Без неї береться спільна. */
  image?: SeoImage | null;
  type?: "website" | "article";
};

/**
 * Метадані сторінки: title, description, Open Graph і Twitter.
 *
 * Next не зливає `openGraph` сторінки з `openGraph` layout, а повністю заміняє його.
 * Тому кожна сторінка передає сюди назву, опис і картинку, а не покладається на layout.
 */
export function pageMetadata({ title, description, image, type = "website" }: PageSeo): Metadata {
  const picture = image ?? DEFAULT_OG_IMAGE;
  return {
    title,
    description,
    openGraph: { title, description, type, siteName: SITE_NAME, images: [picture] },
    twitter: { card: "summary_large_image", title, description, images: [picture] },
  };
}
