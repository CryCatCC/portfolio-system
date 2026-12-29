import { gsap } from "@/lib/gsap";

/*
 * Вихід першого екрана. Елементи розмічені атрибутами, порядок появи такий:
 * label, title (слова з data-intro-word), text, actions, media.
 * Усе вкладається в 1,5 с. До старту елементи сховані в globals.css, тому екран не блимає.
 */

const pick = (root: HTMLElement, selector: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(selector));

/** Запускає вихід у межах `root`. Повертає matchMedia: `mm.revert()` прибирає все при розмонтуванні. */
export function playIntro(root: HTMLElement, onDone?: () => void) {
  const mm = gsap.matchMedia();

  // Без руху нічого не робимо: CSS уже показує елементи.
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const label = pick(root, '[data-intro="label"]');
    const words = pick(root, "[data-intro-word]");
    const text = pick(root, '[data-intro="text"]');
    const actions = pick(root, '[data-intro="actions"]');
    const media = pick(root, '[data-intro="media"]');
    const all = [...label, ...words, ...text, ...actions, ...media];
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
      tl.fromTo(label, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 0);
    }
    if (words.length) {
      tl.fromTo(
        words,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, stagger: { amount: Math.min(0.4, words.length * 0.05) } },
        0.1,
      );
    }
    if (text.length) {
      tl.fromTo(text, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, 0.45);
    }
    if (actions.length) {
      tl.fromTo(actions, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, 0.65);
    }
    if (media.length) {
      // Фото розкривається згори вниз: нижній край відсікання опускається до кінця.
      tl.fromTo(
        media,
        { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut" },
        0.65,
      );
    }
  });

  return mm;
}
