import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export type CardProps = {
  /** Назва роботи. */
  title: string;
  /** Одне речення про те, що це за проєкт. */
  description: string;
  /** Номер або мітка над назвою, наприклад `01`. */
  label?: string;
  /** Куди веде картка. */
  href: string;
  /** Обкладинка роботи. Без неї показується порожня заливка `line`. */
  cover?: StaticImageData;
  /** Опис обкладинки для скрінрідера. Порожній, якщо картинка суто декоративна. */
  coverAlt?: string;
  className?: string;
};

/** Картка роботи: обкладинка, назва, одне речення і перехід у кейс. */
export function Card({
  title,
  description,
  label,
  href,
  cover,
  coverAlt = "",
  className = "",
}: CardProps) {
  return (
    <Link
      href={href}
      className={`flex flex-col gap-4 border border-line bg-surface p-4 rounded-card transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`.trim()}
    >
      <div className="relative aspect-cover overflow-hidden bg-line">
        {cover && (
          <Image
            src={cover}
            alt={coverAlt}
            fill
            sizes="(min-width: 64rem) 33vw, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="flex flex-col gap-2">
        {label && <p className="text-caption uppercase text-ink-muted">{label}</p>}
        <h3 className="text-lead text-ink">{title}</h3>
        <p className="text-body text-ink-muted">{description}</p>
      </div>
      <span className="flex items-center justify-between text-button uppercase text-ink">
        Відкрити кейс
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M4 12 12 4M5.5 4H12v6.5" />
        </svg>
      </span>
    </Link>
  );
}
