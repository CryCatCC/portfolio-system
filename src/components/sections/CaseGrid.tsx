import { Card } from "@/components/Card";
import type { CaseSummary } from "@/lib/cases";

/** Сітка карток кейсів: список робіт, блок на головній і «Other work» під кейсом. */
export function CaseGrid({ cases }: { cases: CaseSummary[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {cases.map((item) => (
        <li key={item.slug} data-reveal="item" className="flex">
          <Card
            className="w-full"
            href={`/work/${item.slug}`}
            label={`${item.role} · ${item.year}`}
            title={item.title}
            description={item.summary}
            tags={item.tags}
            cover={item.cover}
            coverAlt={item.coverAlt}
            actionLabel="Open case"
          />
        </li>
      ))}
    </ul>
  );
}
