@AGENTS.md

# Портфоліо: дизайн-система і сайт

## Проєкт і стек

Сайт-портфоліо junior UI/UX-дизайнерки. Зараз готовий перший екран (`src/app/(site)/page.tsx`).

- Next.js (App Router), TypeScript, Tailwind CSS v4 (токени в `@theme`).
- Шрифт Inter (latin + cyrillic), підключений у `src/app/fonts.ts`.
- Storybook 11 (`@storybook/nextjs-vite`, аддони docs і a11y): `npm run storybook`, порт 6006.
- Перевірки: `npx tsc --noEmit`, `npm run lint`, `npm run build`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Єдине джерело: `@theme` у `src/app/globals.css`. Стандартна палітра Tailwind скинута.

- `canvas` `#F3F3F3`: фон сторінки (`bg-canvas`); текст на `accent` і проєктних кольорах (`text-canvas`).
- `surface` `#FFFFFF`: картки й поля (`bg-surface`).
- `line` `#D8D4CE`: декоративні лінії, рамки карток, закладки About/Contact (`border-line`, `bg-line`). Не для межі поля.
- `accent` `#0F3659`: акцент, контур фокуса (`outline-accent`, `bg-accent`).
- `ink` `#101010`: основний текст, головна кнопка, межа другорядної кнопки (`text-ink`, `bg-ink`).
- `ink-muted` `#666666`: приглушений текст і межа поля форми, не менше 3:1 (`text-ink-muted`, `border-ink-muted`).
- `danger` `#B42318`: помилка, текст і межа поля (`text-danger`, `border-danger`).
- `project-flower` `#B0264D`, `project-recipes` `#0F3659`, `project-map` `#383838`: кольори закладок проєктів (`bg-project-flower`), текст на них `text-canvas`.

## Типографіка

Розмір, висота рядка, трекінг і жирність задані парами в `@theme`. Клас лише один: `text-<назва>`.

- `text-caption` 11/16, трекінг 0,09em: футер, мітки (додавай `uppercase`).
- `text-label` 13/20, вага 500: логотип, мова, підписи полів, текст помилки.
- `text-tab` 11/16, вага 500: мітки закладок.
- `text-button` 11/16, 0,12em, вага 500: текст кнопок (додавай `uppercase`).
- `text-body` 15/24: основний текст і поля.
- `text-lead` 18/28, `text-heading` 28/36: запропоновані, на макеті їх немає.
- `text-display` 38/45, −0,05em: заголовок героя.

## Відступи, радіуси й пропорції

- Відступи: тільки 8, 12, 16, 24, 32 px, тобто числа 2, 3, 4, 6, 8 (`p-4`, `gap-2`).
- Токени розкладки, лише на сторінках (`src/app`): `py-section` 96 px, `px-gutter` ≈77 px, `max-w-content` 1050 px.
- Радіуси: `rounded-control` (кнопки, поля) і `rounded-card` (картки), обидва 0 px. Кругле: `rounded-full`.
- Пропорції: `aspect-cover` 3/2 (обкладинка проєкту), `aspect-magazine` 7/10 (обкладинка журналу).
- Перший екран (`.fit-screen`) масштабується разом з вікном: розміри в `rem`, корінь змінюється в `globals.css`.

## Компоненти

Лежать у `src/components/`, поруч `.stories.tsx` (один `Playground` з Controls) і `.mdx` (Docs). Імпорт: `@/components/Button`.

- `Button`: `variant` primary/secondary, `size` md/lg, `arrow`, `fullWidth`, `href` (стає посиланням), `disabled` + `disabledReason`. Hover: primary стає прозорою з межею `ink`, secondary чорною з текстом `canvas`.
- `Field`: підпис над полем, `multiline` (textarea), `error` + `errorMessage` (з прихованим префіксом `errorPrefix`), власний `id`, `autoComplete`, `disabled`. Hover: межа `ink`; помилка: `danger`.
- `Card`: посилання з обкладинкою (`aspect-cover`), `label`, `title`, `description`, `tags`, `actionLabel`, `cover`. Hover: рамка `ink`.
- `SocialButton`: кругла 40 px, `icon` mail/linkedin/behance, `label` обовʼязковий.
- `LanguageSwitch`: `value` en/ua, `onChange`. Переклад тексту сторінка ще не робить.
- `Bookmarks`: `items` (`label`, `href`, `tone` line/flower/recipes/map, `disabled` + `disabledReason`), `activeHref`. Висота рядка фіксована, на вузькому екрані прокручується.

Стани наведення, фокуса й натискання (`active:`) плавні, 200 мс (300 мс для обкладинки картки), чистим Tailwind без GSAP: `transition duration-200 ease-out motion-reduce:transition-colors`, стискання при натисканні `active:scale-98` (картка `scale-99`, збільшення обкладинки `scale-105`) з `motion-reduce:active:scale-100` і `motion-reduce:group-hover:scale-100`. Для людей з вимкненими анімаціями лишаються лише зміни кольору, масштаб і зсуви вимкнені. Новому інтерактивному елементу давай ті самі класи.

Усі мають видимий фокус (`focus-visible`, контур `accent`) і стан disabled через `aria-disabled` з `disabledReason` (у `Field` через `disabled`). Панель Accessibility у Storybook: 0 порушень на момент перевірки.

## Правила

- Кольори, розміри тексту, радіуси й пропорції тільки з токенів. Нові кольори не додавай.
- Класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `bg-blue-600`), не використовуй: Tailwind мовчки їх ігнорує.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#fff]`) заборонені.
- Відступи в компонентах тільки з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8).
- Використовуй готові компоненти замість нових. Бракує елемента: перелічи, чого бракує, і спитай.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled; поле форми ще й помилку.
- Вимкнена кнопка: `aria-disabled` з поясненням через `aria-describedby`.
- Картини лежать у `src/assets` і імпортуються (`import cover from "@/assets/..."`), не з `public`.
- Після змін у компонентах онови його історію й Docs у Storybook.
- Новий файл компонента: перезапусти `npm run dev` і `npm run storybook`, інакше нові класи не зʼявляться.
- Посилання на ще не створені сторінки роби якорями (`#contact`), не лінками на 404.
- Ширини курсу в класах Tailwind: 375 без префікса, 768 `md:`, 1024 `lg:`, 1440 `xl:` (діє від 1280). `sm:` і `2xl:` не використовуй.
- Сторінки журналу лежать у `src/components/sections/` (`Nav`, `Cover`, `About`, `Contact`, `Ribbon`), кожна з `id` з `docs/homepage.md` (About і Contact ще з `docs/about.md` і `docs/contact.md`). Вони не компоненти системи, історій у Storybook не мають. Те саме для каркаса журналу `src/components/Magazine.tsx`: він показує одну сторінку за хешем адреси (`#about`).

- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють. Посилання в них пиши з `/` (`/#contact`).
- Навігація: `src/components/sections/Nav.tsx` з `'use client'` лише в ньому (`layout.tsx` лишається серверним). Пунктів About і Contact у шапці й футері немає: сторінки перемикають закладки журналу. На 375 і 768 мова й «Let's talk» у меню-disclosure (`aria-expanded`, Escape, поле не менше 44×44 px), на 1024 і 1440 у рядок.
- About і Contact на 1024 і 1440 вміщаються без прокручування (перевірено на 1920×860, 1440×900, 1024×768).

## Кейси і CMS (Keystatic)

- Режим Keystatic обирає `keystatic.config.tsx`: на живому сайті (продакшен-збірка) GitHub, репозиторій `CryCatCC/portfolio-system`, збереження йдуть одразу в `main`, без гілок. Локально в `npm run dev` за замовчуванням локальний режим. Щоб один раз створити GitHub App з локальної адмінки, запусти dev із змінною `NEXT_PUBLIC_KEYSTATIC_GITHUB=1` (PowerShell: `$env:NEXT_PUBLIC_KEYSTATIC_GITHUB = "1"; npm run dev`) і відкрий http://127.0.0.1:3000/keystatic (саме 127.0.0.1, тому в `next.config.ts` є `allowedDevOrigins`). Звичайна адмінка: `npm run dev`, потім http://localhost:3000/keystatic.
- Змінні GitHub-режиму: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`: у `.env.local` локально й у змінних середовища на Vercel. У код їх не записуємо. Обробник API (`src/app/(admin)/api/keystatic/[...params]/route.ts`) створюється при першому запиті, а не під час збірки, тому `npm run build` проходить і без цих змінних. Адмінку в продакшені не вимикаємо.
- Конфіг і колекція `work`: `keystatic.config.tsx` у корені. Поля: назва, slug (латиниця, цифри й дефіс, перевірка регулярним виразом), роль, рік, порядок, теги, короткий опис, обкладинка, опис обкладинки, картинка для шерингу, чернетка, текст кейсу (`fields.markdoc`). Контент-модель з прикладами: `docs/cases/content-model.md`.
- Самі кейси лежать у `content/work/<slug>.mdoc` (з'являються, коли кейс збережено в адмінці). Картинки кейсів: `public/images/work/<slug>/`. Це виняток із правила про `src/assets`: так кладе Keystatic, і в конфігу шлях пишемо без `{slug}`.
- Чернетки кейсів і підготовлені картинки (до завантаження в адмінку): `docs/cases/*.md` і `src/assets/cases/<кейс>/`. Це вихідні файли, на сайт вони не йдуть.
- Два кореневі layout через route groups, адреси сторінок не змінюються: `src/app/(site)/layout.tsx` для сайту (шапка, футер, шрифт, `globals.css`) і `src/app/(admin)/layout.tsx` для адмінки (голі `html` і `body`, без стилів сайту). Сторінка адмінки: `src/app/(admin)/keystatic/`, API: `src/app/(admin)/api/keystatic/[...params]/route.ts`.
- Спільні файли лишаються в `src/app`: `globals.css`, `fonts.ts`, `actions.ts` (на них посилаються Storybook і форма). Нові сторінки сайту клади в `src/app/(site)/`.
- Кейс живе на своїй закладці журналу («03. Cultural Map»), а не в шапці. Закладки будує `getBookmarkItems(cases, from)` у `src/components/sections/bookmarkItems.ts`: About, по закладці на кожен опублікований кейс (`NN. назва до двокрапки`, колір за адресою), Contact. Чернетка закладки не має. `page.tsx` передає закладки в `Cover`, `About`, `Contact`, сторінки кейсів будують їх з `from="case"` (тоді About і Contact ведуть на `/#about` і `/#contact`).
- Сторінки кейсів: `/work/[slug]` (`src/app/(site)/work/[slug]/page.tsx`) і список `/work` (`src/app/(site)/work/page.tsx`, у навігацію не входить, відкривається за адресою). Дані кейсів лише через `src/lib/cases.ts`: `getVisibleCases()` (опубліковані, за полем `order`) і `getCase(slug)` (`null` для чернетки). Чернетки відсікаються тільки там, не додавай читання `content/work` деінде.
- Адреса чернетки чи невідомого кейса дає сторінку «404 This page could not be found» з `noindex`. HTTP-статус при цьому 200, бо відповідь вже почала стрімитись до `notFound()` (так працюють Cache Components, див. `not-found.md` у документації Next). Вміст чернетки не віддається.
- Читання файлів кейсів загорнуте в `"use cache"` (без цього сторінка не збирається статично). Змінений в адмінці кейс або прапорець `draft` видно на сайті після перезапуску `npm run dev` чи нової збірки.
- Текст кейсу малюється з Markdoc: `src/lib/caseMarkdoc.ts` (дерево в JSON) і `src/components/sections/CaseBody.tsx` (компоненти). Картинкам `next/image` дають справжні `width` і `height` з файлу в `public/` (`src/lib/imageSize.ts`, пакет `image-size`), тому картинки будь-яких пропорцій не ламають верстку.
- Блоки «Other work» під кейсом і список беруть картки з `src/components/sections/CaseGrid.tsx` (компонент `Card`). Тексти сторінок англійською, як і решта сайту.
- У шапці пункту «Work» немає. Нижня стрічка на `/work` і `/work/<кейс>` показує «03 — Work».
- SEO: `src/lib/seo.ts`. `SITE_URL` (живий сайт `https://portfolio-system-six-rho.vercel.app/`) іде в `metadataBase` у `src/app/(site)/layout.tsx`, там же запасні метадані зі спільною картинкою `public/og-default.jpg` (зараз тимчасова, 1200×630, заміни її своєю під тим самим іменем). Кожна сторінка задає title, description, og:title, og:description і картинку через `pageMetadata({ title, description, image?, type? })`: Next не зливає `openGraph` сторінки з layout, а заміняє його повністю, тому без помічника картинка загубилась би. Кейс бере title з назви, description з короткого опису, картинку з поля OG, а коли його немає, спільну. Title має `/`, `/work` і кейси; About і Contact це сторінки журналу на `/`, окремих адрес `/about` і `/contact` немає.
- Превʼю чернеток (Next Draft Mode). У адмінці в меню «…» кейса є пункт «Preview» (`previewUrl` у `keystatic.config.tsx`): він відкриває `/api/preview?slug=...` у новій вкладці, там вмикається превʼю й відкривається кейс з банером «Exit preview» (`PreviewBanner`). Вихід: `/api/preview/exit`. У превʼю чернетку віддає лише `getCase`, списки й закладки чернеток не містять. Вмикати превʼю може тільки власниця: на живому сайті потрібен вхід у Keystatic через GitHub і право запису в репозиторій (перевіряє `src/lib/previewAuth.ts` через GitHub API), без входу `401`. Локально в `npm run dev` превʼю дозволене без входу. Зміни з адмінки на живому сайті потрапляють у превʼю після нового деплою (1–2 хвилини), бо сайт читає кейси з файлів збірки.
- Режим сховища (GitHub чи локальний) і репозиторій лежать у `src/lib/keystaticMode.ts`, їх імпортують конфіг Keystatic і перевірка превʼю.
- Збірка проходить без `Suspense` навколо адмінки. Якщо колись впаде на `/keystatic` з помилкою про Suspense, у layout адмінки загорни компонент з `await connection()` (`next/server`) у `<Suspense>`.

## Анімації (GSAP)

- Правила руху зібрані в скілі `site-motion` (`.claude/skills/site-motion/SKILL.md`): де код анімацій і `"use client"`, поява при скролі, сітка кейсів, мікровзаємодії на Tailwind, перехід між сторінками, reduced motion, тривалості й правило «після переходу й повернення все видно». Перед будь-якою роботою з рухом читай його разом зі скілами `gsap-*`. Змінюєш правила руху тут чи в коді, онови й скіл.

- Для анімацій на сайті використовуємо лише GSAP: пакети `gsap` і `@gsap/react`. Інших бібліотек анімацій не додаємо. Скіли GSAP лежать у `.agents/skills` (симлінки в `.claude/skills`): читай `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline` перед написанням анімацій.
- Реєстрація плагінів (`useGSAP`, `ScrollTrigger`) одна, у `src/lib/gsap.ts`. Імпортуй `gsap`, `ScrollTrigger`, `useGSAP` звідси (`@/lib/gsap`), не з пакетів напряму.
- Анімації пишемо в клієнтських компонентах (`"use client"`) через `useGSAP` з `scope` (ref контейнера): очищення при демонтуванні робиться автоматично. GSAP не викликаємо під час серверного рендеру.
- Вихід першого екрана (готово): `playIntro` у `src/lib/intro.ts`, увесь вихід до 1,5 с. Елементи розмічаємо атрибутами `data-intro="label|text|actions|media|magazine"`, заголовок ділить на слова `SplitWords` (`src/components/sections/SplitWords.tsx`, слова мають `data-intro-word`). Порядок: label, title, text, actions, media (фото, форма й `magazine` це обкладинка журналу разом із закладками, вона теж розкривається згори вниз; текст стартує з нуля секунд, вихід до 1,5 с). Нову сторінку підключай так: для сторінок журналу нічого (їх запускає `Magazine` при першому показі), для самостійних сторінок загорни вміст у `IntroScope` (`src/components/sections/IntroScope.tsx`).
- Без блимання: до старту розмічені елементи сховані в `globals.css` (`[data-intro]`, `opacity: 0`), GSAP їх показує. Якщо скрипт не запрацював, через 4 с CSS покаже все сам. При `prefers-reduced-motion: reduce` елементи лише проявляються без руху (див. правило нижче), без скрипта (`scripting: none`) усе видно одразу. Не став `clearProps` на `opacity` і не прибирай інлайнову opacity після виходу: CSS знову сховає елемент.
- У браузерній панелі Claude (preview) `requestAnimationFrame` не йде, тому рух там не перевірити; дивись у звичайному браузері.
- Поява при скролі (готово): `src/lib/reveal.ts` (`setupReveal`, ScrollTrigger з `once: true`, кожен елемент один раз, 0,5–0,8 с). Розмітка: `data-reveal="title"` (слова через `<SplitWords reveal />`), `"line"` (лінія зліва направо, клас `reveal-line` чи `reveal-line-top` замість `border`), `"item"` (рядки, картки, абзаци; `data-reveal-line` додає лінію рядка), `"list"` (його `<li>` по черзі), `"media"` (фото розкривається, `data-parallax` на `<img>` рухає його за скролом). До появи елементи ховає `globals.css`, скрипт знімає аварійний показ (`animation: none`), без скрипта все зʼявиться через 6 с.
- Які сторінки підключені: сторінки журналу (`Magazine`, при першому показі) і самостійні (`IntroScope`). Те, що лежить нижче першого екрана, `playIntro` не грає, а віддає скролу. Скрол-контейнер визначає `scrollerOf`: на lg на `/work` і кейсах скролиться `main`, нижче lg вікно. Нові блоки познач атрибутами; на самостійній сторінці вони мають лежати всередині `IntroScope` (на `/work` він охоплює й сітку карток, інакше картки покаже лише аварійний показ через 6 с). Картки в групі виходять по черзі, 0,15 с між ними.
- Перевірка руху: у вікні перегляду Claude рух іде лише коли панель видима (`show_pane`) і в системі ввімкнено анімації.
- Заплановано: нічого, окрім нових сторінок.
- Обовʼязково поважаємо `prefers-reduced-motion` (через `gsap.matchMedia()`, умова `reduce`). Правило: людям, які вимкнули анімації в системі, рух не показуємо, а плавне проявлення (`opacity`) лишаємо. Прибираємо: зсуви (`y`, `x`), масштаб, `clip-path`-розкриття, паралакс, малювання ліній (лінія лише проявляється через `--line-o`), підйом закладки при наведенні. Лишаємо: `opacity`-проявлення (0,4–0,6 с) і зміну кольору. Нова анімація без гілки `reduce` не приймається: не клади рух у код без неї. Не показувати контент зовсім теж не можна: CSS ховає елементи, GSAP їх проявляє, а без скрипта (`scripting: none`) усе видно одразу.
- Анімуємо `transform` і `opacity`, не розміри й відступи. Нові відступи й кольори це не обходить: правила токенів діють і тут.
- Код анімацій не змішуємо зі сторінками `src/app`: окремі компоненти-обгортки або хуки поруч із компонентами (`src/components/`, `src/components/sections/`).

## Форма заявки

- Форма на сторінці `Contact` (`src/components/sections/Contact.tsx`). Тексти й перевірки: `src/lib/contactForm.ts`, спільні для браузера й сервера.
- Серверна функція `submitContact` у `src/app/actions.ts`: перевіряє поля й бот-пастку, потім надсилає лист через Resend (`resend.emails.send()`). Клієнт Resend створюється всередині функції.
- Ключ лежить у змінній `RESEND_API_KEY`: у `.env.local` локально й у змінних середовища на Vercel. У код його не записуємо.
- Файли `.env*` не читаємо й не відкриваємо (вони в `.gitignore`).
- Будь-яка помилка надсилання (немає ключа, виняток, `error` у відповіді) дає один результат: форма лишається з введеним, над нею повідомлення про збій, помилка йде в `console.error` без ключа.
- Лист: від «Портфоліо <onboarding@resend.dev>», кому `CONTACT_EMAIL`, `replyTo` пошта відвідувача, тема «Заявка з сайту від [ім'я]», тіло простим текстом.

## Посилання

- План сайту: `docs/myplan.md`.
- Опис головної як журналу, по сторінках (id, зміст, гортання, поведінка на 375/768/1024/1440): `docs/homepage.md`.
- Спільне для всіх сторінок (шапка `nav`, нижня стрічка `ribbon`, обгортка): `docs/layout.md`.
- Сторінка «Про мене» (секції `about-intro`, `about-experience`, `about-facts`): `docs/about.md`.
- Сторінка «Контакти» (секції `contact-intro`, `contact-channels`, `contact-form`, форма заявки): `docs/contact.md`.
- Токени з причинами: `docs/tokens.md`; сира чернетка з Figma: `docs/tokens-draft.md`.
- Storybook: `npm run storybook` (http://localhost:6006), токени в Foundations/Tokens.
- Макет першого екрана: Figma, файл `fmer13yGrV9dmyAUCJa0Ne`, фрейм `84-200`.
