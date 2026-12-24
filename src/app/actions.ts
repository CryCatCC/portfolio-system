"use server";

import { Resend } from "resend";
import {
  CONTACT_EMAIL,
  emptyValues,
  isHoneypotFilled,
  readValues,
  validateContact,
  type ContactState,
  type ContactValues,
} from "@/lib/contactForm";

/** Надсилає заявку листом через Resend. Будь-яка проблема (немає ключа, виняток, error у відповіді) кидає помилку. */
async function sendEmail({ name, email, message }: ContactValues) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  // Клієнт створюємо тут, а не на рівні файлу: без ключа модуль не падає при завантаженні.
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: "Портфоліо <onboarding@resend.dev>",
    to: CONTACT_EMAIL,
    replyTo: email,
    // Переноси рядків у темі не потрібні й небезпечні.
    subject: `Заявка з сайту від ${name.replace(/[\r\n]+/g, " ")}`,
    text: `Ім'я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
  });
  if (error) throw new Error(`${error.name}: ${error.message}`);
}

/** Заявка з форми Contact: перевіряє поля й надсилає лист. */
export async function submitContact(previous: ContactState, formData: FormData): Promise<ContactState> {
  const attempt = previous.attempt + 1;
  const success: ContactState = { status: "success", errors: {}, values: emptyValues, attempt };

  // Пастка для ботів: відповідаємо як на успіх, але нічого не робимо.
  if (isHoneypotFilled(formData)) return success;

  const values = readValues(formData);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values, attempt };

  const trimmed: ContactValues = {
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  };

  try {
    await sendEmail(trimmed);
  } catch (error) {
    // Лише повідомлення, без ключа: видно в терміналі dev-сервера й у логах Vercel.
    console.error("Contact form: sending failed:", error instanceof Error ? error.message : error);
    return { status: "failed", errors: {}, values, attempt };
  }

  return success;
}
