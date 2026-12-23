import { Bookmarks } from "@/components/Bookmarks";
import { bookmarkItems } from "./bookmarkItems";

/** Контакти: остання сторінка журналу, картка-відповідь. Вміст додамо пізніше. */
export function Contact() {
  return (
    <section id="contact" className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4">
      <Bookmarks items={bookmarkItems} activeHref="#contact" label="Portfolio sections" className="max-w-105" />
      <h1 className="text-display text-ink">Contact</h1>
    </section>
  );
}
