import Image from "next/image";
import { Bookmarks } from "@/components/Bookmarks";
import { Button } from "@/components/Button";
import { SocialButton } from "@/components/SocialButton";
import coverMagazine from "@/assets/cover-magazine.webp";
import { HeaderControls } from "./HeaderControls";

const bookmarks = [
  { label: "About", href: "#about", tone: "line" },
  { label: "01. Flower Shop", href: "#flower-shop", tone: "flower" },
  { label: "02. Recipes", href: "#recipes", tone: "recipes" },
  { label: "03. Cultural Map", href: "#cultural-map", tone: "map" },
  { label: "Contact", href: "#contact", tone: "line" },
] as const;

export default function Home() {
  return (
    <div className="fit-screen relative flex min-h-screen flex-col px-8 lg:h-dvh lg:min-h-0 lg:overflow-hidden lg:px-gutter">
      <header className="flex w-full flex-wrap items-center justify-between gap-4 py-4 lg:py-8">
        <span className="text-label text-ink">TETIANA CH</span>
        <HeaderControls />
      </header>

      <main className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col items-center gap-8 py-4 lg:relative lg:left-3 lg:flex-row lg:justify-between lg:pb-16">
        <div className="flex flex-col gap-6 lg:w-120">
          <p className="flex items-center gap-3 text-button uppercase text-ink-muted">
            <span aria-hidden="true" className="h-px w-6 bg-ink-muted" />
            Junior UI/UX designer
          </p>
          <h1 className="text-display text-ink">
            Hi! I&apos;m Tania :)
            <br />I design digital experiences with clarity and purpose.
          </h1>
          <p className="text-body text-ink-muted">
            A considered balance of human needs, thoughtful interactions, and a sharp visual point
            of view.
          </p>
          <div className="w-70 max-w-full">
            <Button href="#cases" variant="secondary" size="lg" arrow fullWidth>
              Open portfolio
            </Button>
          </div>
          <div className="flex gap-4 lg:fixed lg:top-1/2 lg:left-5 lg:-translate-y-1/2 lg:flex-col">
            <SocialButton icon="mail" label="Email" href="#contact" />
            <SocialButton icon="linkedin" label="LinkedIn" href="#contact" />
            <SocialButton icon="behance" label="Behance" href="#contact" />
          </div>
        </div>

        <div className="flex w-full max-w-105 flex-col">
          <Bookmarks items={[...bookmarks]} label="Portfolio sections" className="lg:overflow-visible" />
          <div className="relative aspect-magazine">
            <Image
              src={coverMagazine}
              alt="Portfolio magazine cover: Tetiana CH, UI/UX designer, volume 01, 2026. Three phone screens show app projects."
              className="absolute -top-1/70 -left-2/50 h-auto w-8/7 max-w-none"
              priority
            />
          </div>
        </div>
      </main>

      <footer className="flex w-full items-center justify-between gap-4 py-4 text-caption lg:py-8 uppercase text-ink-muted">
        <span>© 2026 Tetiana CH</span>
        <span className="hidden sm:inline">Digital design / Selected work</span>
        <span>01 — Home</span>
      </footer>
    </div>
  );
}
