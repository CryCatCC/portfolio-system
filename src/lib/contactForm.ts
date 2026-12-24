/** Адреса, на яку приходять заявки. Показується й у тексті збою надсилання. */
export const CONTACT_EMAIL = "tetiana.ch.design@gmail.com";

/** Тексти форми заявки (англійською, за таблицею Тані). Нових текстів не вигадуємо: чого тут немає, того на формі немає. */
export const contactTexts = {
  labels: { name: "Name", email: "Email", message: "Message" },
  messageHint: "Up to 1000 characters",
  submit: "Send me a message",
  submitNote: "I reply within one business day.",
  pending: "Sending…",
  errorPrefix: "Error:",
  summaryHeading: "Message not sent. Fix these fields:",
  errors: {
    nameEmpty: "Enter your name.",
    emailEmpty: "Enter your email.",
    emailFormat: "Email must be in the format name@example.com.",
    messageEmpty: "Enter your message.",
    messageTooLong: "Message must be 1000 characters or fewer.",
  },
  success: "Message sent. I will reply to the email you entered within one business day.",
  failure: `The message was not sent because of a technical error. Try again in a few minutes or write to me at ${CONTACT_EMAIL}.`,
  honeypotLabel: "Do not fill in this field",
} as const;

export const MESSAGE_MAX_LENGTH = 1000;

/** Назва поля-пастки: нейтральна, не схожа на жодне поле контактів, щоб автозаповнення не підставило туди дані. */
export const HONEYPOT_NAME = "ref_token";

export type ContactField = "name" | "email" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactState = {
  status: "idle" | "error" | "failed" | "success";
  errors: ContactErrors;
  /** Введене людиною: підставляється назад у поля, бо React 19 скидає некеровані поля після action. */
  values: ContactValues;
  /** Лічильник спроб, щоб після кожної невдалої спроби фокус знову йшов на зведення помилок. */
  attempt: number;
};

export const emptyValues: ContactValues = { name: "", email: "", message: "" };

export const initialContactState: ContactState = {
  status: "idle",
  errors: {},
  values: emptyValues,
  attempt: 0,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function readValues(formData: FormData): ContactValues {
  return {
    name: text(formData, "name"),
    email: text(formData, "email"),
    message: text(formData, "message"),
  };
}

export function isHoneypotFilled(formData: FormData) {
  return text(formData, HONEYPOT_NAME).trim() !== "";
}

/** Перевірки форми. Пробіли на початку й у кінці ігноруються. Викликається і в браузері, і на сервері. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = contactTexts.errors.nameEmpty;

  if (!email) errors.email = contactTexts.errors.emailEmpty;
  else if (!emailPattern.test(email)) errors.email = contactTexts.errors.emailFormat;

  if (!message) errors.message = contactTexts.errors.messageEmpty;
  else if ([...message].length > MESSAGE_MAX_LENGTH) errors.message = contactTexts.errors.messageTooLong;

  return errors;
}
