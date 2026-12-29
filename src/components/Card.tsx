import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";

export type CardProps = {
  /** Назва роботи. */
  title: string;
  /** Одне речення про те, що це за проєкт. */
  description: string;
  /** Номер або мітка над назвою, наприклад `01`. */
  label?: string;
  /** Короткі мітки проєкту, наприклад платформа чи тип. Показуються під описом. */
  tags?: readonly string[];
  /** Куди веде картка. */
  href: string;
  /** Напис внизу картки. */
  actionLabel?: string;
  /** Обкладинка роботи. Без неї показується порожня заливка `line`. */
  cover?: StaticImageData;
  /** Опис обкладинки для скрінрідера. Порожній, якщо картинка суто декоративна. */
  coverAlt?: string;
  /** Вимикає картку через `aria-disabled`: вона лишається в порядку Tab, але нікуди не веде. */
  disabled?: boolean;
  /** Пояснення, чому картка недоступна, наприклад «Кейс скоро зʼявиться». Читається скрінрідером через `aria-describedby`. */
  disabledReason?: string;
  className?: string;
};

const base =
  "group flex flex-col gap-4 border bg-surface p-4 rounded-card transition duration-200 ease-out motion-reduce:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Картка роботи: обкладинка, назва, одне речення і перехід у кейс. */
export function Card({
  title,
  description,
  label,
  tags,
  href,
  actionLabel = "Відкрити кейс",
  cover,
  coverAlt = "",
  disabled = false,
  disabledReason,
  className = "",
}: CardProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);
  const strong = disabled ? "text-ink-muted" : "text-ink";

  const content = (
    <>
      <div className="relative aspect-cover overflow-hidden bg-line">
        {cover && (
          <Image
            src={cover}
            alt={coverAlt}
            fill
            sizes="(min-width: 64rem) 33vw, 100vw"
            className={`object-cover transition-transform duration-300 ease-out ${disabled ? "" : "group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"}`}
          />
        )}
      </div>
      <div className="flex flex-col gap-2">
        {label && <p className="text-caption uppercase text-ink-muted">{label}</p>}
        <h3 className={`text-lead ${strong}`}>{title}</h3>
        <p className="text-body text-ink-muted">{description}</p>
        {tags && tags.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="border border-line px-2 text-caption uppercase text-ink-muted">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
      <span className={`mt-auto flex items-center justify-between text-button uppercase ${strong}`}>
        {actionLabel}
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
    </>
  );

  if (disabled) {
    return (
      <>
        <span
          role="link"
          tabIndex={0}
          aria-disabled="true"
          aria-describedby={hasReason ? reasonId : undefined}
          className={`${base} border-line cursor-not-allowed ${className}`.trim()}
        >
          {content}
        </span>
        {hasReason && (
          <span id={reasonId} className="sr-only">
            {disabledReason}
          </span>
        )}
      </>
    );
  }

  return (
    <Link
      href={href}
      className={`${base} border-line hover:border-ink focus-visible:border-ink active:bg-canvas active:scale-99 motion-reduce:active:scale-100 ${className}`.trim()}
    >
      {content}
    </Link>
  );
}
