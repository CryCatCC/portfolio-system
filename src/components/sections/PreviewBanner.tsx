const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Смуга над кейсом у режимі превʼю: каже, що це превʼю, і дає вийти. Звичайний `<a>`, а не `Link`, щоб Next не відкрив адресу виходу заздалегідь. */
export function PreviewBanner({ draft }: { draft: boolean }) {
  return (
    <div
      role="status"
      className="flex shrink-0 flex-wrap items-center justify-between gap-4 border border-accent bg-surface p-4"
    >
      <p className="text-label text-ink">
        {draft ? "Preview mode: this case is a draft and is hidden from visitors." : "Preview mode is on."}
      </p>
      <a href="/api/preview/exit" className={`text-button uppercase text-accent underline ${focusRing}`}>
        Exit preview
      </a>
    </div>
  );
}
