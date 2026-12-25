import { useId } from "react";

export type Language = "en" | "ua";

export type LanguageSwitchProps = {
  /** Активна мова: `en` або `ua`. */
  value: Language;
  /** Викликається, коли користувач обирає іншу мову. */
  onChange: (language: Language) => void;
  /** Вимикає перемикач через `aria-disabled`: кнопки лишаються в порядку Tab, але мову не змінюють. */
  disabled?: boolean;
  /** Пояснення, чому перемикач недоступний. Читається скрінрідером через `aria-describedby`. */
  disabledReason?: string;
  className?: string;
};

const options: { value: Language; label: string; name: string }[] = [
  { value: "en", label: "ENG", name: "English" },
  { value: "ua", label: "UA", name: "Українська" },
];

const item =
  "inline-flex min-h-6 min-w-6 items-center justify-center text-label transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Перемикач мови сайту: ENG / UA. Активна мова темна, неактивна приглушена. */
export function LanguageSwitch({
  value,
  onChange,
  disabled = false,
  disabledReason,
  className = "",
}: LanguageSwitchProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  return (
    <>
      <div
        role="group"
        aria-label="Language"
        aria-describedby={hasReason ? reasonId : undefined}
        className={`inline-flex items-center gap-1 ${className}`.trim()}
      >
        {options.map((option, index) => (
          <span key={option.value} className="inline-flex items-center gap-1">
            {index > 0 && (
              <span aria-hidden="true" className="text-label text-ink-muted">
                /
              </span>
            )}
            <button
              type="button"
              lang={option.value === "ua" ? "uk" : "en"}
              aria-label={`${option.label}, ${option.name}`}
              aria-pressed={value === option.value}
              aria-disabled={disabled || undefined}
              onClick={() => {
                if (!disabled) onChange(option.value);
              }}
              className={`${item} ${
                disabled
                  ? "cursor-not-allowed text-ink-muted"
                  : `cursor-pointer ${value === option.value ? "text-ink" : "text-ink-muted hover:text-ink"}`
              }`}
            >
              {option.label}
            </button>
          </span>
        ))}
      </div>
      {hasReason && (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      )}
    </>
  );
}
