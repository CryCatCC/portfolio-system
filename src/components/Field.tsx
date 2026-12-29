import { useId, type ComponentPropsWithoutRef } from "react";

type FieldBaseProps = {
  /** Підпис над полем. Обов'язковий: поле без підпису недоступне скрінрідеру. */
  label: string;
  /** Показує поле в стані помилки: межа й текст `danger`, `aria-invalid`. */
  error?: boolean;
  /** Текст помилки під полем. Показується лише коли `error` увімкнено. */
  errorMessage?: string;
  /** Візуально прихований префікс перед текстом помилки: його читає скрінрідер, щоб відрізнити помилку від підказки. */
  errorPrefix?: string;
  /** Власний id поля, щоб на нього посилалося зведення помилок (`href="#id"`). Без нього id генерується. */
  id?: string;
  /** Підказка браузеру, що підставити: `name`, `email`, `off`. Пояснює мету поля (WCAG 1.3.5). */
  autoComplete?: string;
};

type SingleLineProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<"input">, keyof FieldBaseProps> & {
    /** Однорядкове поле (за замовчуванням). */
    multiline?: false;
  };

type MultiLineProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<"textarea">, keyof FieldBaseProps> & {
    /** Багаторядкове поле для довгого тексту, наприклад повідомлення. */
    multiline: true;
  };

export type FieldProps = SingleLineProps | MultiLineProps;

const control =
  "w-full border bg-surface px-4 py-3 rounded-control text-body text-ink placeholder:text-ink-muted transition duration-200 ease-out motion-reduce:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:border-line disabled:bg-canvas disabled:text-ink-muted";

const borderDefault = "border-ink-muted hover:border-ink focus-visible:border-accent active:border-ink";
const borderError = "border-danger";

/** Текстове поле з підписом: однорядкове або багаторядкове (`multiline`). Використовуй для форм: імʼя, пошта, повідомлення. */
export function Field({
  label,
  error = false,
  errorMessage,
  errorPrefix = "Помилка:",
  id: idProp,
  multiline = false,
  className = "",
  disabled,
  ...rest
}: FieldProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const errorId = `${id}-error`;
  const showError = error && Boolean(errorMessage);

  const shared = {
    id,
    disabled,
    "aria-invalid": error || undefined,
    "aria-describedby": showError ? errorId : rest["aria-describedby"],
    className: `${control} ${error ? borderError : borderDefault} ${multiline ? "resize-y" : ""}`.trim(),
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`.trim()}>
      <label htmlFor={id} className="text-label text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea rows={4} {...(rest as ComponentPropsWithoutRef<"textarea">)} {...shared} />
      ) : (
        <input {...(rest as ComponentPropsWithoutRef<"input">)} {...shared} />
      )}
      {showError && (
        <p id={errorId} className="text-label text-danger">
          <span className="sr-only">{errorPrefix} </span>
          {errorMessage}
        </p>
      )}
    </div>
  );
}
