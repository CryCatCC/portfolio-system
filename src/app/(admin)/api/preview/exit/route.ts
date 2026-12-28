import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Вимикає превʼю чернеток. Після цього чернетка знову відповідає «не знайдено». Дозволено всім: це лише знімає cookie. */
export async function GET() {
  (await draftMode()).disable();
  redirect("/work");
}
