/**
 * Ділить рядок на слова для виходу заголовка. Текст і пробіли лишаються, як були.
 * Слова мають `data-intro-word` (вихід першого екрана) або, з `reveal`, `data-reveal-word` (поява при скролі).
 * Пробіл лежить усередині слова (нерозривний), а не між елементами: так відступ між словами
 * не залежить від того, як браузер обробляє пробіли між `inline-block`.
 */
export function SplitWords({ text, reveal = false }: { text: string; reveal?: boolean }) {
  const wordAttr = reveal ? { "data-reveal-word": "" } : { "data-intro-word": "" };
  const words = text.split(" ");
  return words.map((word, index) => (
    <span key={index} {...wordAttr} className="inline-block">
      {index < words.length - 1 ? `${word} ` : word}
    </span>
  ));
}
