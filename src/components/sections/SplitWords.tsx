import { Fragment } from "react";

/**
 * Ділить рядок на слова для виходу заголовка. Текст і пробіли лишаються, як були.
 * Слова мають `data-intro-word` (вихід першого екрана) або, з `reveal`, `data-reveal-word` (поява при скролі).
 */
export function SplitWords({ text, reveal = false }: { text: string; reveal?: boolean }) {
  const wordAttr = reveal ? { "data-reveal-word": "" } : { "data-intro-word": "" };
  const words = text.split(" ");
  return words.map((word, index) => (
    <Fragment key={index}>
      <span {...wordAttr} className="inline-block">
        {word}
      </span>
      {index < words.length - 1 && " "}
    </Fragment>
  ));
}
