import { useId, type ComponentPropsWithoutRef } from "react";

export type FieldProps = Omit<ComponentPropsWithoutRef<"input">, "id"> & {
  /** Підпис над полем. Обов'язковий: поле без підпису недоступне скрінрідеру. */
  label: string;
  /** Показує поле в стані помилки: межа й текст `danger`, `aria-invalid`. */
  error?: boolean;
  /** Текст помилки під полем. Показується лише коли `error` увімкнено. */
  errorMessage?: string;
};

const input =
  "w-full border bg-surface px-4 py-3 rounded-control text-body text-ink placeholder:text-ink-muted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:border-line disabled:bg-canvas disabled:text-ink-muted";

const borderDefault = "border-ink-muted hover:border-ink";
const borderError = "border-danger";

/** Однорядкове текстове поле з підписом. Використовуй для форм: імʼя, пошта, повідомлення. */
export function Field({
  label,
  error = false,
  errorMessage,
  className = "",
  disabled,
  ...rest
}: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const showError = error && Boolean(errorMessage);

  return (
    <div className={`flex flex-col gap-2 ${className}`.trim()}>
      <label htmlFor={id} className="text-label text-ink">
        {label}
      </label>
      <input
        {...rest}
        id={id}
        disabled={disabled}
        aria-invalid={error || undefined}
        aria-describedby={showError ? errorId : rest["aria-describedby"]}
        className={`${input} ${error ? borderError : borderDefault}`}
      />
      {showError && (
        <p id={errorId} className="text-label text-danger">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
