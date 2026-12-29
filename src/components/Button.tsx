import Link from "next/link";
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
  /** Додає стрілку ↗ у правому краї кнопки, текст лишається ліворуч. */
  arrow?: boolean;
  /** Розтягує кнопку на всю ширину контейнера. Ширину задає контейнер. */
  fullWidth?: boolean;
  /** Якщо задано, кнопка стає посиланням (перехід на сторінку чи якір на секцію). Вимкнена кнопка лишається кнопкою. */
  href?: string;
};

const base =
  "inline-flex items-center gap-2 border rounded-control text-button uppercase transition duration-200 ease-out motion-reduce:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants = {
  primary:
    "bg-ink text-canvas border-ink hover:bg-transparent hover:text-ink active:bg-line active:text-ink active:scale-98 motion-reduce:active:scale-100 cursor-pointer",
  secondary:
    "bg-transparent text-ink border-ink hover:bg-ink hover:text-canvas active:bg-ink-muted active:border-ink-muted active:text-canvas active:scale-98 motion-reduce:active:scale-100 cursor-pointer",
} as const;

const disabledStyle = "bg-line text-ink-muted border-line cursor-not-allowed";

const iconSizes = {
  md: "size-4",
  lg: "size-5",
} as const;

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
  fullWidth = false,
  href,
  className = "",
  children,
  onClick,
  type = "button",
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const classes = `${base} ${arrow ? "justify-between" : "justify-center"} ${fullWidth ? "w-full" : ""} ${sizes[size]} ${disabled ? disabledStyle : variants[variant]} ${className}`.trim();
  const icon = arrow && (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`${iconSizes[size]} shrink-0`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={classes}>
        {children}
        {icon}
      </Link>
    );
  }

  return (
    <>
      <button
        {...rest}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={hasReason ? reasonId : rest["aria-describedby"]}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
        className={classes}
      >
        {children}
        {icon}
      </button>
      {hasReason && (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      )}
    </>
  );
}
