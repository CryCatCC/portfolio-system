"use client";

import { useActionState, useEffect, useRef, type MouseEvent } from "react";
import { submitContact } from "@/app/actions";
import { Bookmarks } from "@/components/Bookmarks";
import { Button } from "@/components/Button";
import { Field } from "@/components/Field";
import { SocialButton } from "@/components/SocialButton";
import {
  CONTACT_EMAIL,
  HONEYPOT_NAME,
  contactTexts,
  initialContactState,
  isHoneypotFilled,
  readValues,
  validateContact,
  type ContactField,
  type ContactState,
} from "@/lib/contactForm";
import { bookmarkItems } from "./bookmarkItems";

const fieldIds: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
};

const fieldOrder: ContactField[] = ["name", "email", "message"];

const soon = "Coming soon.";

/** Контакти: остання сторінка журналу, картка-відповідь. Заявку надсилає серверна функція `submitContact`. */
export function Contact() {
  const summaryRef = useRef<HTMLDivElement>(null);

  const [state, formAction, pending] = useActionState(
    async (previous: ContactState, formData: FormData): Promise<ContactState> => {
      // React виконує виклики action по черзі, тому повторні натискання стають у чергу.
      // Якщо перша заявка вже пройшла, наступні не надсилаємо вдруге.
      if (previous.status === "success") return previous;

      // Ті самі перевірки, що й на сервері, дають відповідь без звернення до нього.
      if (!isHoneypotFilled(formData)) {
        const values = readValues(formData);
        const errors = validateContact(values);
        if (Object.keys(errors).length > 0) {
          return { status: "error", errors, values, attempt: previous.attempt + 1 };
        }
      }
      return await submitContact(previous, formData);
    },
    initialContactState,
  );

  // Після невдалої спроби фокус переходить на зведення помилок.
  useEffect(() => {
    if (state.status === "error") summaryRef.current?.focus();
  }, [state]);

  // Хеш адреси обирає сторінку журналу, тому посилання зі зведення не змінюють адресу, а ставлять фокус на поле.
  function focusField(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    document.getElementById(id)?.focus();
  }

  const errorFields = fieldOrder.filter((field) => state.errors[field]);
  const messageHintId = `${fieldIds.message}-hint`;

  return (
    <section id="contact" className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4 lg:overflow-y-auto">
      <Bookmarks items={bookmarkItems} activeHref="#contact" label="Portfolio sections" className="max-w-105" />

      <section id="contact-intro" aria-labelledby="contact-intro-title" className="flex shrink-0 flex-col gap-4">
        <h1 id="contact-intro-title" className="text-heading text-ink">
          Contact
        </h1>
        <p className="text-lead text-ink-muted">
          Tell me about your project or just write. I reply within one business day.
        </p>
      </section>

      <section
        id="contact-channels"
        aria-label="Ways to reach me"
        className="flex shrink-0 flex-col gap-4 lg:flex-row lg:gap-8"
      >
        <div className="flex items-center gap-3">
          <SocialButton icon="mail" label="Write an email" href={`mailto:${CONTACT_EMAIL}`} />
          <span className="text-label text-ink">Email</span>
        </div>
        <div className="flex items-center gap-3">
          <SocialButton icon="linkedin" label="LinkedIn" href="#contact" disabled disabledReason={soon} />
          <span className="text-label text-ink-muted">LinkedIn</span>
        </div>
        <div className="flex items-center gap-3">
          <SocialButton icon="behance" label="Behance" href="#contact" disabled disabledReason={soon} />
          <span className="text-label text-ink-muted">Behance</span>
        </div>
      </section>

      <section id="contact-form" aria-labelledby="contact-form-title" className="grid shrink-0 gap-8 lg:grid-cols-2">
        <h2 id="contact-form-title" className="text-lead text-ink">
          Or write here
        </h2>

        <div className="flex w-full max-w-105 flex-col gap-6 md:mx-auto lg:mx-0">
          <div role="status" className={state.status === "success" ? "border border-line bg-surface p-6" : ""}>
            {state.status === "success" && <p className="text-body text-ink">{contactTexts.success}</p>}
          </div>

          {state.status === "failed" && (
            <div role="alert" className="border border-danger bg-surface p-4">
              <p className="text-label text-danger">{contactTexts.failure}</p>
            </div>
          )}

          {state.status !== "success" && (
            <form
              action={formAction}
              noValidate
              className="flex flex-col gap-6 rounded-card border border-line bg-surface p-6"
            >
              {state.status === "error" && (
                <div ref={summaryRef} tabIndex={-1} className="flex flex-col gap-2 border border-danger p-4">
                  <h2 className="text-label text-danger">{contactTexts.summaryHeading}</h2>
                  <ul className="flex flex-col gap-2">
                    {errorFields.map((field) => (
                      <li key={field}>
                        <a
                          href={`#${fieldIds[field]}`}
                          onClick={(event) => focusField(event, fieldIds[field])}
                          className="text-label text-danger underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          {state.errors[field]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Field
                label={contactTexts.labels.name}
                id={fieldIds.name}
                name="name"
                autoComplete="name"
                defaultValue={state.values.name}
                error={Boolean(state.errors.name)}
                errorMessage={state.errors.name}
                errorPrefix={contactTexts.errorPrefix}
              />
              <Field
                label={contactTexts.labels.email}
                id={fieldIds.email}
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={state.values.email}
                error={Boolean(state.errors.email)}
                errorMessage={state.errors.email}
                errorPrefix={contactTexts.errorPrefix}
              />
              <div className="flex flex-col gap-2">
                <Field
                  multiline
                  label={contactTexts.labels.message}
                  id={fieldIds.message}
                  name="message"
                  defaultValue={state.values.message}
                  aria-describedby={state.errors.message ? undefined : messageHintId}
                  error={Boolean(state.errors.message)}
                  errorMessage={state.errors.message}
                  errorPrefix={contactTexts.errorPrefix}
                />
                {!state.errors.message && (
                  <p id={messageHintId} className="text-label text-ink-muted">
                    {contactTexts.messageHint}
                  </p>
                )}
              </div>

              {/* Пастка для ботів: поза екраном, без Tab, прихована від скрінрідерів. */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor={HONEYPOT_NAME}>{contactTexts.honeypotLabel}</label>
                <input id={HONEYPOT_NAME} name={HONEYPOT_NAME} type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="flex flex-col gap-3">
                <Button type="submit" fullWidth disabled={pending}>
                  {pending ? contactTexts.pending : contactTexts.submit}
                </Button>
                <p className="text-label text-ink-muted">{contactTexts.submitNote}</p>
              </div>
            </form>
          )}
        </div>
      </section>
    </section>
  );
}
