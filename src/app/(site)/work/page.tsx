import type { Metadata } from "next";
import { CaseGrid } from "@/components/sections/CaseGrid";
import { getVisibleCases } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies by Tetiana CH, a junior UI/UX designer.",
};

/** Список кейсів. Чернеток тут немає: їх відсікає `getVisibleCases`. */
export default async function WorkPage() {
  const cases = await getVisibleCases();

  return (
    <main
      tabIndex={0}
      className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:overflow-y-auto"
    >
      <h1 className="text-heading text-ink">Selected work</h1>
      {cases.length === 0 ? (
        <p className="text-body text-ink-muted">No case studies are published yet.</p>
      ) : (
        <CaseGrid cases={cases} />
      )}
    </main>
  );
}
