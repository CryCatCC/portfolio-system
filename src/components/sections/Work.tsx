import { Button } from "@/components/Button";
import type { CaseSummary } from "@/lib/cases";
import { CaseGrid } from "./CaseGrid";

/** Роботи: сторінка журналу з опублікованими кейсами. Чернеток тут немає, їх відсікає `getVisibleCases`. */
export function Work({ cases }: { cases: CaseSummary[] }) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      tabIndex={0}
      className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:overflow-y-auto"
    >
      <h1 id="work-title" className="text-heading text-ink">
        Selected work
      </h1>
      {cases.length === 0 ? (
        <p className="text-body text-ink-muted">No case studies are published yet.</p>
      ) : (
        <CaseGrid cases={cases} />
      )}
      <div className="w-70 max-w-full shrink-0">
        <Button href="/work" variant="secondary" size="lg" arrow fullWidth>
          All work
        </Button>
      </div>
    </section>
  );
}
