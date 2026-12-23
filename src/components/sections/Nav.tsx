import { HeaderControls } from "./HeaderControls";

/** Шапка журналу: логотип, мова, «Let's talk». Постійна на всіх сторінках. */
export function Nav() {
  return (
    <header id="nav" className="flex w-full flex-wrap items-center justify-between gap-4 py-4 lg:py-8">
      <span className="text-label text-ink">TETIANA CH</span>
      <HeaderControls />
    </header>
  );
}
