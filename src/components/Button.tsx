import { useId, type ComponentPropsWithoutRef } from "react";

export type ButtonProps = Omit<ComponentPropsWithoutRef<"button">, "disabled"> & {
  /** Вигляд кнопки: `primary` (суцільна, головна дія) або `secondary` (з межею, другорядна дія). */
  variant?: "primary" | "secondary";
  /** Розмір: `md` або `lg` (більші відступи). */
  size?: "md" | "lg";
  /** Вимикає кнопку через `aria-disabled`: вона лишається в порядку Tab, але не спрацьовує. */
  disabled?: boolean;
  /** Пояснення, чому кнопка вимкнена. Читається скрінрідером через `aria-describedby`. */
  disabledReason?: string;
  /** Додає стрілку ↗ після тексту. */
  arrow?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 border rounded-control text-button uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants = {
  primary: "bg-ink text-canvas border-ink hover:bg-accent hover:border-accent cursor-pointer",
  secondary: "bg-transparent text-ink border-ink-muted hover:bg-surface hover:border-ink cursor-pointer",
} as const;

const disabledStyle = "bg-line text-ink-muted border-line cursor-not-allowed";

const sizes = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
} as const;

/** Кнопка дії. Використовуй `primary` для головної дії на екрані, `secondary` для другорядної. */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  arrow = false,
  className = "",
  children,
  onClick,
  type = "button",
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  return (
    <>
      <button
        {...rest}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={hasReason ? reasonId : rest["aria-describedby"]}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
        className={`${base} ${sizes[size]} ${disabled ? disabledStyle : variants[variant]} ${className}`.trim()}
      >
        {children}
        {arrow && <span aria-hidden="true">↗</span>}
      </button>
      {hasReason && (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      )}
    </>
  );
}
