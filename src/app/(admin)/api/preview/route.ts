import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { canPreview } from "@/lib/previewAuth";

// Той самий вигляд адреси, що й у поля slug в адмінці.
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Вмикає превʼю чернеток і відкриває кейс. Адресу дає кнопка Preview у Keystatic: `/api/preview?slug=...`. */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";

  if (!(await canPreview())) {
    return new Response("Preview is only for the site owner. Log in at /keystatic first.", { status: 401 });
  }
  if (!SLUG.test(slug)) {
    return new Response("Invalid case address.", { status: 400 });
  }

  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
