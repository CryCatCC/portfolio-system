import { Fragment } from "react";

/** Ділить рядок на слова для виходу заголовка (`data-intro-word`). Текст і пробіли лишаються, як були. */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((word, index) => (
    <Fragment key={index}>
      <span data-intro-word className="inline-block">
        {word}
      </span>
      {index < words.length - 1 && " "}
    </Fragment>
  ));
}
