import { gsap, ScrollTrigger } from "@/lib/gsap";

/*
 * Поява при скролі. Елементи розмічаємо атрибутами, до появи їх ховає globals.css:
 *   data-reveal="title"  заголовок, слова (data-reveal-word) виходять по черзі
 *   data-reveal="line"   лінія малюється зліва направо (клас reveal-line або reveal-line-top)
 *   data-reveal="item"   рядок чи картка, групи виходять по черзі (data-reveal-line: рядок ще й малює свою лінію)
 *   data-reveal="list"   список: його <li> виходять по черзі
 *   data-reveal="media"  фото розкривається згори вниз і трохи рухається за скролом (data-parallax на <img>)
 * Кожен елемент з'являється один раз. Одна поява 0,5–0,8 с.
 */

const START = "top 88%";

type Scroller = HTMLElement | Window;

/** Найближчий предок, що сам прокручується (на lg це `main` кейсів), інакше вікно. */
export function scrollerOf(el: HTMLElement): Scroller {
  for (let parent = el.parentElement; parent; parent = parent.parentElement) {
    const overflow = getComputedStyle(parent).overflowY;
    if (overflow === "auto" || overflow === "scroll") return parent;
  }
  return window;
}

/** Елемент ще нижче видимої області: його покаже скрол, а не вихід першого екрана. */
export function isOffscreen(el: HTMLElement, scroller: Scroller) {
  const bottom = scroller instanceof Window ? window.innerHeight : scroller.getBoundingClientRect().bottom;
  return el.getBoundingClientRect().top > bottom * 0.95;
}

const pick = (root: HTMLElement, selector: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(selector));

// Скрипт узяв елемент на себе: аварійний показ із CSS більше не потрібен.
const own = (els: HTMLElement[]) => els.forEach((el) => (el.style.animation = "none"));

function drawLine(el: HTMLElement) {
  gsap.fromTo(el, { "--line": 0 }, { "--line": 1, duration: 0.8, ease: "power2.inOut" });
}

/** Рядки й картки: ті, що потрапили в екран разом, виходять по черзі. */
export function revealItems(items: HTMLElement[], scroller: Scroller) {
  if (items.length === 0) return;
  own(items);
  ScrollTrigger.batch(items, {
    scroller,
    start: START,
    once: true,
    interval: 0.1,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          // Одна за одною: 0,15 с між елементами, а довга група не розтягується більше ніж на 0,45 с.
          stagger: Math.min(0.15, 0.45 / Math.max(batch.length - 1, 1)),
          overwrite: true,
          // Інлайнову opacity лишаємо: без неї CSS знову сховав би елемент.
          onComplete: () => gsap.set(batch, { clearProps: "transform" }),
        },
      );
      (batch as HTMLElement[]).filter((el) => el.hasAttribute("data-reveal-line")).forEach(drawLine);
    },
  });
}

/** Фото: розкривається згори вниз, потім трохи рухається за скролом. `bleed`: зображення виступає за свою рамку. */
export function revealMedia(el: HTMLElement, scroller: Scroller, bleed = false) {
  own([el]);
  const open = bleed ? "inset(-10% -20% -10% -20%)" : "inset(0% 0% 0% 0%)";
  ScrollTrigger.create({
    trigger: el,
    scroller,
    start: START,
    once: true,
    onEnter: () => {
      gsap.fromTo(
        el,
        { opacity: 1, clipPath: bleed ? "inset(-10% -20% 110% -20%)" : "inset(0% 0% 100% 0%)" },
        {
          clipPath: open,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete: () => gsap.set(el, { clearProps: "clipPath" }),
        },
      );
    },
  });

  const image = el.querySelector<HTMLElement>("[data-parallax]");
  if (image) {
    gsap.fromTo(
      image,
      { scale: 1.12, yPercent: -4 },
      {
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: el, scroller, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  }
}

function revealTitle(title: HTMLElement, scroller: Scroller) {
  const words = pick(title, "[data-reveal-word]");
  if (words.length === 0) return;
  own(words);
  ScrollTrigger.create({
    trigger: title,
    scroller,
    start: START,
    once: true,
    onEnter: () => {
      gsap.fromTo(
        words,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
          stagger: { amount: Math.min(0.3, words.length * 0.05) },
          onComplete: () => gsap.set(words, { clearProps: "transform" }),
        },
      );
    },
  });
}

function revealLine(line: HTMLElement, scroller: Scroller) {
  own([line]);
  ScrollTrigger.create({ trigger: line, scroller, start: START, once: true, onEnter: () => drawLine(line) });
}

/**
 * Підключає появу при скролі для всього, що розмічено всередині `root`.
 * `delay` відкладає старт: елементи, що вже на екрані, виходять після виходу першого екрана.
 * Повертає matchMedia: `mm.revert()` прибирає все при розмонтуванні.
 */
export function setupReveal(root: HTMLElement, delay = 0) {
  const mm = gsap.matchMedia();

  const run = () => {
    const scroller = scrollerOf(root);
    pick(root, '[data-reveal="title"]').forEach((title) => revealTitle(title, scroller));
    pick(root, '[data-reveal="line"]').forEach((line) => revealLine(line, scroller));
    revealItems(pick(root, '[data-reveal="item"], [data-reveal="list"] > li'), scroller);
    pick(root, '[data-reveal="media"]').forEach((media) => revealMedia(media, scroller));
    ScrollTrigger.refresh();
  };
  const build = () => {
    if (delay > 0) gsap.delayedCall(delay, run);
    else run();
  };

  // Окремо для вузьких екранів (скролиться вікно) і для lg (на кейсах скролиться `main`).
  mm.add("(prefers-reduced-motion: no-preference) and (min-width: 64rem)", build);
  mm.add("(prefers-reduced-motion: no-preference) and (max-width: 63.99rem)", build);

  return mm;
}
