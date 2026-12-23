import { Bookmarks } from "@/components/Bookmarks";
import { bookmarkItems } from "./bookmarkItems";

/** Про мене: перший розворот після обкладинки. Вміст додамо пізніше. */
export function About() {
  return (
    <section id="about" className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4">
      <Bookmarks items={bookmarkItems} activeHref="#about" label="Portfolio sections" className="max-w-105" />
      <h1 className="text-display text-ink">About</h1>
    </section>
  );
}
