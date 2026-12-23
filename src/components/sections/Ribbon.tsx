/** Нижня журнальна стрічка. Постійна на всіх сторінках, замінює футер. */
export function Ribbon() {
  return (
    <footer
      id="ribbon"
      className="flex w-full items-center justify-between gap-4 py-4 text-caption lg:py-8 uppercase text-ink-muted"
    >
      <span>© 2026 Tetiana CH</span>
      <span className="hidden md:inline">Digital design / Selected work</span>
      <span>01 — Home</span>
    </footer>
  );
}
