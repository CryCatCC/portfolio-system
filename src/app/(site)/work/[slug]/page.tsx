import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition } from "react";
import { Bookmarks } from "@/components/Bookmarks";
import { getBookmarkItems } from "@/components/sections/bookmarkItems";
import { CaseBody } from "@/components/sections/CaseBody";
import { IntroScope } from "@/components/sections/IntroScope";
import { SplitWords } from "@/components/sections/SplitWords";
import { CaseGrid } from "@/components/sections/CaseGrid";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { getCase, getVisibleCases } from "@/lib/cases";
import { pageMetadata } from "@/lib/seo";

// Збираємо лише опубліковані кейси. Чернетка сюди не потрапляє.
export async function generateStaticParams() {
  const cases = await getVisibleCases();
  // З Cache Components потрібен хоча б один параметр. Коли опублікованих кейсів немає,
  // віддаємо адресу-заглушку: вона теж дає «не знайдено», бо такого кейса немає.
  if (cases.length === 0) return [{ slug: "not-published" }];
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCase(slug);
  if (!item) return {};
  // Заголовок сторінки й og:title: назва кейсу. Опис: короткий опис. Картинка: поле OG з адмінки,
  // а коли воно порожнє, спільна `public/og-default.jpg`.
  return pageMetadata({
    title: item.title,
    description: item.summary,
    image: item.ogImage ? { url: item.ogImage, width: 1200, height: 630, alt: item.title } : null,
    type: "article",
  });
}

// params читаємо всередині <Suspense>: так Next збирає статичну оболонку сторінки заздалегідь.
export default function CasePage({ params }: PageProps<"/work/[slug]">) {
  return (
    <ViewTransition name="page" share="page-fade" default="none">
    <main
      tabIndex={0}
      className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:overflow-y-auto"
    >
      <Suspense fallback={<p className="text-body text-ink-muted">Loading the case…</p>}>
        <CaseContent params={params} />
      </Suspense>
    </main>
    </ViewTransition>
  );
}

async function CaseContent({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const item = await getCase(slug);
  // Чернетка й невідома адреса однаково дають «не знайдено».
  if (!item) notFound();

  const cases = await getVisibleCases();
  const others = cases.filter((other) => other.slug !== slug);

  return (
    <>
      {item.preview && <PreviewBanner draft={item.isDraft} />}
      {/* Кейс живе на своїй закладці журналу, як About і Contact. */}
      <Bookmarks
        items={getBookmarkItems(cases, "case")}
        activeHref={`/work/${slug}`}
        label="Portfolio sections"
        className="max-w-105 shrink-0"
      />

      <IntroScope>
      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <p data-intro="label" className="text-caption uppercase text-ink-muted">
            {item.role} · {item.year}
          </p>
          <h1 className="max-w-prose text-heading text-ink">
            <SplitWords text={item.title} />
          </h1>
          <ul data-intro="actions" className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <li key={tag} className="border border-line px-2 text-caption uppercase text-ink-muted">
                {tag}
              </li>
            ))}
          </ul>
          <p data-intro="text" className="max-w-prose text-lead text-ink-muted">{item.summary}</p>
        </header>

        <Image
          src={item.cover.src}
          alt={item.coverAlt}
          width={item.cover.width}
          height={item.cover.height}
          sizes="(min-width: 64rem) 1050px, 100vw"
          priority
          data-intro="media"
          className="h-auto w-full max-w-full border border-line"
        />

        <CaseBody tree={item.body} />
      </article>

      {others.length > 0 && (
        <section
          aria-labelledby="other-work-title"
          data-reveal="line"
          className="reveal-line-top flex flex-col gap-6 pt-8"
        >
          <h2 id="other-work-title" data-reveal="title" className="text-heading text-ink">
            <SplitWords text="Other work" reveal />
          </h2>
          <CaseGrid cases={others} />
        </section>
      )}
      </IntroScope>
    </>
  );
}
