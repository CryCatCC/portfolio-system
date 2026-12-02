export type Language = "en" | "ua";

export type LanguageSwitchProps = {
  /** Активна мова: `en` або `ua`. */
  value: Language;
  /** Викликається, коли користувач обирає іншу мову. */
  onChange: (language: Language) => void;
  className?: string;
};

const options: { value: Language; label: string; name: string }[] = [
  { value: "en", label: "ENG", name: "English" },
  { value: "ua", label: "UA", name: "Українська" },
];

const item =
  "text-label transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Перемикач мови сайту: ENG / UA. Активна мова темна, неактивна приглушена. */
export function LanguageSwitch({ value, onChange, className = "" }: LanguageSwitchProps) {
  return (
    <div role="group" aria-label="Language" className={`inline-flex items-center gap-1 ${className}`.trim()}>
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
            onClick={() => onChange(option.value)}
            className={`${item} cursor-pointer ${value === option.value ? "text-ink" : "text-ink-muted hover:text-ink"}`}
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}
