"use server";

import {
  emptyValues,
  isHoneypotFilled,
  readValues,
  validateContact,
  type ContactState,
} from "@/lib/contactForm";

/** Заявка з форми Contact. Поки лише перевіряє поля й повертає успіх: лист не надсилається. */
export async function submitContact(previous: ContactState, formData: FormData): Promise<ContactState> {
  const attempt = previous.attempt + 1;
  const success: ContactState = { status: "success", errors: {}, values: emptyValues, attempt };

  // Пастка для ботів: відповідаємо як на успіх, але нічого не робимо.
  if (isHoneypotFilled(formData)) return success;

  const values = readValues(formData);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values, attempt };

  // Тут буде надсилання листа (наступний крок).
  return success;
}
