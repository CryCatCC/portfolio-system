import Image from "next/image";
import { Bookmarks, type BookmarkItem } from "@/components/Bookmarks";
import { Button } from "@/components/Button";
import { SocialButton } from "@/components/SocialButton";
import coverMagazine from "@/assets/cover-magazine.webp";
import { CONTACT_EMAIL } from "@/lib/contactForm";
import { SplitWords } from "@/components/sections/SplitWords";

/** Обкладинка: перша сторінка журналу. */
export function Cover({ bookmarks }: { bookmarks: BookmarkItem[] }) {
  return (
    <section
      id="cover"
      className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col items-center gap-8 py-4 lg:relative lg:left-3 lg:flex-row lg:justify-between lg:pb-16"
    >
      <div className="flex flex-col gap-6 lg:w-120">
        <p data-intro="label" className="flex items-center gap-3 text-button uppercase text-ink-muted">
          <span aria-hidden="true" className="h-px w-6 bg-ink-muted" />
          Junior UI/UX designer
        </p>
        <h1 className="text-display text-ink">
          <SplitWords text="Hi! I'm Tania :)" />
          <br />
          <SplitWords text="I design digital experiences with clarity and purpose." />
        </h1>
        <p data-intro="text" className="text-body text-ink-muted">
          A considered balance of human needs, thoughtful interactions, and a sharp visual point of
          view.
        </p>
        <div data-intro="actions" className="w-70 max-w-full">
          <Button href="#about" variant="secondary" size="lg" arrow fullWidth>
            Open portfolio
          </Button>
        </div>
        <div className="flex gap-4 lg:fixed lg:top-1/2 lg:left-5 lg:-translate-y-1/2 lg:flex-col">
          <SocialButton icon="mail" label="Email" href={`mailto:${CONTACT_EMAIL}`} />
          <SocialButton icon="linkedin" label="LinkedIn" href="#contact" disabled disabledReason="Coming soon." />
          <SocialButton icon="behance" label="Behance" href="#contact" disabled disabledReason="Coming soon." />
        </div>
      </div>

      <div className="flex w-full max-w-105 flex-col">
        <Bookmarks items={bookmarks} label="Portfolio sections" className="lg:overflow-visible" />
        <div className="relative aspect-magazine">
          <Image
            src={coverMagazine}
            alt="Portfolio magazine cover: Tetiana CH, UI/UX designer, volume 01, 2026. Three phone screens show app projects."
            className="absolute -top-1/70 -left-2/50 h-auto w-8/7 max-w-none"
            priority
            data-intro="media"
          />
        </div>
      </div>
    </section>
  );
}
