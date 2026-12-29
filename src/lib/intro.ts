import { gsap } from "@/lib/gsap";
import { isOffscreen, revealItems, revealMedia, scrollerOf } from "@/lib/reveal";

/*
 * Вихід першого екрана. Елементи розмічені атрибутами, порядок появи такий:
 * label, title (слова з data-intro-word), text, actions, media.
 * Обкладинка журналу (`magazine`) разом із закладками розкривається згори вниз.
 * Усе вкладається в 1,5 с. До старту елементи сховані в globals.css, тому екран не блимає.
 * Елементи, що лежать нижче екрана, у вихід не беруть: їх показує скрол (src/lib/reveal.ts).
 */

const pick = (root: HTMLElement, selector: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(selector));

/** Запускає вихід у межах `root`. Повертає matchMedia: `mm.revert()` прибирає все при розмонтуванні. */
export function playIntro(root: HTMLElement, onDone?: () => void) {
  const mm = gsap.matchMedia();

  // Користувачам із вимкненими анімаціями лишаємо тільки плавне проявлення: без зсувів і відсікання.
  mm.add({ motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (context) => {
    const reduce = Boolean(context.conditions?.reduce);
    const shift = (y: number) => (reduce ? {} : { y });
    const scroller = scrollerOf(root);
    // Що нижче екрана, віддаємо скролу, решту грає вихід.
    const onScreen = (els: HTMLElement[]) => {
      const lower = els.filter((el) => isOffscreen(el, scroller));
      return { shown: els.filter((el) => !lower.includes(el)), lower };
    };
    const labels = onScreen(pick(root, '[data-intro="label"]'));
    const texts = onScreen(pick(root, '[data-intro="text"]'));
    const buttons = onScreen(pick(root, '[data-intro="actions"]'));
    const photos = onScreen(pick(root, '[data-intro="media"]'));
    const covers = onScreen(pick(root, '[data-intro="magazine"]'));
    revealItems([...labels.lower, ...texts.lower, ...buttons.lower], scroller, reduce);
    photos.lower.forEach((el) => revealMedia(el, scroller, false, reduce));
    covers.lower.forEach((el) => revealMedia(el, scroller, true, reduce));

    const label = labels.shown;
    const words = pick(root, "[data-intro-word]");
    const text = texts.shown;
    const actions = buttons.shown;
    const media = photos.shown;
    const magazine = covers.shown;
    const all = [...label, ...words, ...text, ...actions, ...media, ...magazine];
    if (all.length === 0) return;

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete() {
        // Інлайн opacity лишаємо: без нього CSS знову сховав би елемент.
        gsap.set(all, { clearProps: "transform,clipPath" });
        onDone?.();
      },
    });

    if (label.length) {
      tl.fromTo(label, { opacity: 0, ...shift(12) }, { opacity: 1, ...shift(0), duration: 0.5 }, 0);
    }
    if (words.length) {
      tl.fromTo(
        words,
        { opacity: 0, ...shift(16) },
        { opacity: 1, ...shift(0), duration: 0.6, stagger: { amount: Math.min(0.4, words.length * 0.05) } },
        0,
      );
    }
    if (text.length) {
      tl.fromTo(text, { opacity: 0, ...shift(12) }, { opacity: 1, ...shift(0), duration: 0.5, stagger: 0.1 }, 0.35);
    }
    if (actions.length) {
      tl.fromTo(actions, { opacity: 0, ...shift(12) }, { opacity: 1, ...shift(0), duration: 0.5, stagger: 0.1 }, 0.5);
    }
    if (reduce) {
      // Без руху фото й обкладинка просто проявляються.
      const photos = [...media, ...magazine];
      if (photos.length) tl.fromTo(photos, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, 0.45);
    } else if (media.length) {
      // Фото розкривається згори вниз: нижній край відсікання опускається до кінця.
      tl.fromTo(
        media,
        { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut" },
        0.45,
      );
    }
    if (!reduce && magazine.length) {
      // Згори вниз: нижній край відсікання опускається. Краї з мінусом, бо обкладинка
      // трохи виступає за свою колонку, і наприкінці вона не мусить «стрибнути».
      tl.fromTo(
        magazine,
        { opacity: 1, clipPath: "inset(-10% -20% 110% -20%)" },
        { clipPath: "inset(-10% -20% -10% -20%)", duration: 1, ease: "power2.inOut" },
        0.2,
      );
    }
  });

  return mm;
}
