import { ViewTransition } from "react";
import { Bookmarks } from "@/components/Bookmarks";
import { getBookmarkItems } from "@/components/sections/bookmarkItems";
import { IntroScope } from "@/components/sections/IntroScope";
import { SplitWords } from "@/components/sections/SplitWords";
import { CaseGrid } from "@/components/sections/CaseGrid";
import { getVisibleCases } from "@/lib/cases";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description: "Case studies by Tetiana CH, a junior UI/UX designer.",
});

/** Список кейсів. Чернеток тут немає: їх відсікає `getVisibleCases`. */
export default async function WorkPage() {
  const cases = await getVisibleCases();

  return (
    <ViewTransition name="page" share="page-fade" default="none">
    <main
      tabIndex={0}
      className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:overflow-y-auto"
    >
      <Bookmarks items={getBookmarkItems(cases, "case")} label="Portfolio sections" className="max-w-105 shrink-0" />
      {/* Область виходу охоплює й сітку: картки з'являються по черзі, коли вона заходить в екран. */}
      <IntroScope>
        <h1 className="text-heading text-ink">
          <SplitWords text="Selected work" />
        </h1>
        {cases.length === 0 ? (
          <p className="text-body text-ink-muted">No case studies are published yet.</p>
        ) : (
          <CaseGrid cases={cases} />
        )}
      </IntroScope>
    </main>
    </ViewTransition>
  );
}
