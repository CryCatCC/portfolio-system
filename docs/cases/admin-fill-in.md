# Що вписати й вставити в адмінку Keystatic

Адмінка на живому сайті: `<адреса сайту>/keystatic` (в адресному рядку з'явиться `/keystatic/branch/main`, бо збереження йдуть одразу в `main`). Локально: `npm run dev`, далі http://localhost:3000/keystatic. Колекція Work, кнопка Add. На кожен кейс окремий запис. Тексти англійською, як у чернетках.

Усі файли картинок лежать у `src/assets/cases/<папка кейсу>/`. У кнопці «Choose file» вибирай їх звідти.

## Порядок заповнення (однаковий для всіх кейсів)

1. Новий кейс: у списку Work натисни «Add».
2. Поля збоку, зверху вниз: Title, Page address (slug, латиницею), Role, Year, Order in the list, Tags, Short description, Cover image, Cover description (alt text), Sharing image (JPG 1200×630, поле для прев'ю в месенджерах).
3. Draft: лишай увімкненим, поки не перевіриш усе (під галочкою підказка про приховування кейса з сайту).
4. Текст кейсу в центральному документі «Case text». Заголовки став через панель форматування: `##` це «Heading 2», `###` це «Heading 3», символами `##` не пиши. Картинка в тексті: остання іконка на панелі форматування (або `/` → Image). Щоб додати опис, натисни на картинку, потім олівець: у вікні «Image details» заповни «Alt text».
5. Create (зверху праворуч) для нового кейса, Save для зміненого. Теги вписуй по одному: натисни Add, впиши слово, ще раз Add для наступного.
6. Подивитись чернетку на сайті до публікації: пункт «Preview» у меню «…» кейса (іконка біля кнопки збереження). Сайт відкриється з плашкою режиму прев'ю, вийти з нього можна кнопкою «Exit preview» на цій плашці. Прев'ю працює лише для власниці, після входу в Keystatic через GitHub.
7. Коли кейс готовий, зніми галочку Draft і натисни Save. На сайті зміна з'явиться через 1–2 хвилини: стільки Vercel перезбирає сайт.

---

## Кейс 1. FloverLover

Папка з файлами: `src/assets/cases/flower-shop/`

| Поле в адмінці | Що вписати або вибрати |
| --- | --- |
| Title | `FloverLover: bouquet delivery landing page` |
| Page address (slug) | `flower-shop` |
| Role | `UI/UX Designer` |
| Year | `2025` |
| Order in the list | `1` |
| Tags | `Web`, `Landing`, `Research` |
| Short description | `A landing page that introduces a new service: custom bouquets delivered to the door.` |
| Cover image | `cover.webp` |
| Cover description (alt text) | `Landing page first screen with the "Order a bouquet" button` |
| Sharing image | `og.jpg` |
| Draft | залишити ввімкненим |

### Case text

```
## In short

FloverLover is a flower shop that wanted to launch a new service: bouquets made to order and delivered to the customer. I designed a landing page that explains the service and leads visitors to place an order, working from research to final design.

## The task and constraints

The page had to follow a clear list of client requirements: a call to action, a benefits block, a gallery, delivery details, reviews and an order form. It was a study assignment in the style of a client project, so there was no real client and no deadline beyond handing in the homework on time.

## My role

I did all of it myself under the guidance of a mentor: research, references, wireframes, content and visual design.

## Key decisions

### Decision 1: a calm, minimalist look

The audience of a flower shop is people of about 25 to 40 with a medium or higher income. I took this from the audiences of competitor sites and assumed that ours would be similar. While studying those sites I saw that most of them looked dated and overloaded: a menu in several rows, many buttons at the top, many colours with no clear accent. On one of them a grey banner clashed with bright bouquets, and the prices in light pink on grey were hard to read. A new visitor has to work to find their way there.

I wanted the opposite: a page that is pleasant to look at and easy to understand at first glance. Minimalism was also in the client's brief, so the brief and my research pointed in the same direction. I limited the palette to three shades of pink (dark burgundy for headings, raspberry for the button and subheading, and a very light, almost white background with a lavender tint), used one typeface, Montserrat, and left a lot of air on a light background. The soft colours do not strain the eyes, and the attention goes to the bouquets.

I also trust a business more when its website looks professional, because the site is the first face a customer meets. I wanted that feeling here: calm, but not careless.

[КАРТИНКА] competitor.webp
Alt: First screen of a competitor site with a menu in several rows, a grey banner and light pink prices

Підпис (курсивом): Competitor site, Camellia. Its first screen: a menu in several rows, a grey banner that clashes with the bright bouquets and light pink prices that are hard to read.

[КАРТИНКА] first-screen.webp
Alt: My first screen with one typeface, three shades of pink and one button

Підпис (курсивом): My first screen: one typeface, three shades of pink, a light background and one clear button.

### Decision 2: approximate prices in the gallery

Every bouquet is made to order, and its cost depends on the colours chosen. Exact prices would be misleading, so the gallery shows approximate prices and says that every order is priced individually. Visitors still get an idea of the budget before they ask.

[КАРТИНКА] gallery.webp
Alt: Gallery of bouquets with approximate prices and category filters

Підпис (курсивом): The gallery shows approximate prices and category filters, so visitors can judge the budget before they ask.

### Decision 3: a short order form, planned in wireframes first

The form asks only for what the florist needs to start: name, phone number, number of bouquets, approximate budget, occasion and a comment. Budget and occasion help to pick the flowers, and the rest keeps the form quick to fill in. I worked out the fields and their order in a wireframe first and only then added the brand colours and photography, so the structure was settled before I made any decisions about looks.

[КАРТИНКА] form-wireframe-to-final.webp
Alt: Order form wireframe on the left and the final design on the right

Підпис (курсивом): Left: the wireframe of the order form, where the fields and their order were settled. Right: the final design with the same structure in the brand colours.

[КАРТИНКА] delivery.webp
Alt: Delivery section with three steps and a map of the delivery area

Підпис (курсивом): Delivery in three steps and a map of the delivery area answer how and where a bouquet will arrive.

## Result

The result is a minimalist landing page that meets every requirement: a first screen with an "Order a bouquet" call to action, a benefits block, a gallery of works with approximate prices, a delivery block, reviews, an order form and a footer. The page was not launched, so there are no live numbers. My mentor and other students on the course reviewed it. I could not test it with real customers, but I would give three to five people the task of ordering a bouquet and watch without helping. The design works if most of them reach the order on their own, without hints and extra clicks. I would also note how long it takes and where they get stuck. In real use I would look at the share of visitors who submit the form and at how many orders need a clarifying call about the price.

## What I took away

I learned to build a landing page from research to final design and to work to a client's list of requirements. Next time I would show the wireframes to a few real customers before the visual stage, so the structure is checked by people outside the course.
```

---

## Кейс 2. CookingCompanion

Папка з файлами: `src/assets/cases/recipes/`

| Поле в адмінці | Що вписати або вибрати |
| --- | --- |
| Title | `CookingCompanion: recipe app with a meal planner` |
| Page address (slug) | `recipes` |
| Role | `UI/UX Designer` |
| Year | `2025` |
| Order in the list | `2` |
| Tags | `Web`, `Planner`, `Research` |
| Short description | `A web app for storing recipes, planning meals and sharing cooking experiences.` |
| Cover image | `cover.webp` |
| Cover description (alt text) | `CookingCompanion home page on a laptop screen with a recipe search` |
| Sharing image | `og.jpg` |
| Draft | залишити ввімкненим |

### Case text

```
## In short

CookingCompanion is a web app for food lovers: they find and save recipes, build meal plans and generate shopping lists, and contributors publish their own recipes. I designed the main screens, from research and user flows to responsive final designs.

## The task and constraints

The project had three goals: give users an easy-to-use platform for storing and organising recipes, help contributors showcase their cooking expertise, and make cooking enjoyable and efficient. The app has two kinds of users with different needs, so both journeys had to work. It was a study project with no deadline beyond handing in homework on time.

## My role

I worked alone under the guidance of a mentor and did everything: audience and competitor research, references, user flows, wireframes, final screens and the mobile and tablet versions.

## Key decisions

### Decision 1: two personas, two user flows

The app serves a home cook and a recipe contributor, and their goals differ. I mapped the journey from entering the website to completing key actions for both, including registration and creating a meal plan. Flows came before wireframes, so every screen exists for a reason in a journey.

[КАРТИНКА] meal-plan-flow.webp
Alt: User flow diagram for creating a meal plan

Підпис (курсивом): The user flow for creating a meal plan, from entering the website to completing the plan.

### Decision 2: the home page starts with search

Most visitors come to find a dish, so the home page leads with search under the line "Cook with pleasure, plan with ease!". Profile, planning and publishing come after that first step.

[КАРТИНКА] mobile.webp
Alt: Mobile screens of the home page with search and meal categories

Підпис (курсивом): Mobile screens of the home page: search comes first, followed by meal categories.

### Decision 3: a meal plan calendar by day

The meal plan lets users plan dishes day by day in a calendar, which is how people usually think about what to cook. I worked out the idea in wireframes of the key pages (profile, calendar, dish creation form) before moving to final screens.

[КАРТИНКА] meal-plan-wireframe-to-final.webp
Alt: Meal plan calendar wireframe on the left and the final design on the right

Підпис (курсивом): Left: the wireframe of the meal plan calendar. Right: the final design with the same day-by-day layout.

## Result

The result is a complete set of screens that covers finding recipes, saving your own and planning what to cook and when, including sign up, sign in and password recovery, with versions for mobile and tablet. The app was not built or launched, so there are no usage numbers. My mentor and other students on the course reviewed the work. To measure it I would watch how many new users create a first meal plan and how many return to it the next week.

## What I took away

I went through the whole design process, from research and user flows to responsive final screens. Next time I would test the flows with a few people who cook regularly, using a clickable prototype, before polishing the final screens.
```

---

## Кейс 3. Cultural Map

Папка з файлами: `src/assets/cases/cultural-map/`

| Поле в адмінці | Що вписати або вибрати |
| --- | --- |
| Title | `Cultural Map: mobile app for local events` |
| Page address (slug) | `cultural-map` |
| Role | `UI/UX Designer` |
| Year | `2025` |
| Order in the list | `3` |
| Tags | `Mobile`, `Map`, `Research` |
| Short description | `A mobile app that brings cultural events together on one interactive map.` |
| Cover image | `cover.webp` |
| Cover description (alt text) | `Cultural MAP logo and the app's welcome screen on a phone, with a traveller in the background` |
| Sharing image | `og.jpg` |
| Draft | залишити ввімкненим |

### Case text

```
## In short

Cultural Map is a mobile app that shows cultural events on one interactive map. I designed it from discovery and research to a UI kit and final screens.

## The task and constraints

In large cities it is hard to find cultural events: information is scattered across websites, social media pages and local posters, so people miss concerts, exhibitions and festivals. The task was to let people discover events nearby without searching in many places. It was a study project with no deadline beyond handing in homework on time.

## My role

I worked alone under the guidance of a mentor. I covered all three stages: discovery and analysis (personas, competitive analysis, user flows), UX (information architecture, wireframes, an interactive prototype, interviews and testing) and UI (visual concept, design system, interface, prototyping and animation rules).

[КАРТИНКА] process.webp
Alt: Three stages of the work: discovery and analysis, UX and UI

Підпис (курсивом): The three stages of the work and what each of them included.

## Key decisions

### Decision 1: the map is the main screen

Events were scattered because there was no single place to look at them. Putting them all on one interactive map, with search by category, date and location, makes finding something nearby a matter of a few taps. Users can also save favourites and build personal routes, in their own city or on a trip.

[КАРТИНКА] event-flow.webp
Alt: Screens for finding an event on the map and adding it to a route

Підпис (курсивом): The path from the map to a route: find an event, open its page and add it to a route.

### Decision 2: quick sign-up by phone, Telegram or Viber

Onboarding should not stand between a person and the events. Sign-up works with a phone number and an SMS code, or through Telegram and Viber, and location detection lets users start exploring around them immediately.

### Decision 3: a dark, cinematic style

The events are about live experience, so the interface is built around photography of events in a dark style, with a white and blue palette and the Mukta typeface in Regular and SemiBold. Photos carry the mood and the interface stays out of their way.

[КАРТИНКА] ui-kit.webp
Alt: UI kit with the logo, colour palette and the Mukta typeface

Підпис (курсивом): The UI kit with the logo, the colour palette and the Mukta typeface that keep the dark style consistent.

## Result

The result is a mobile app design that gathers cultural events in one place, with a UI kit and an interactive prototype. User interviews and testing were part of the UX stage, and my mentor and other students on the course reviewed the final work. The app was not released, so there are no usage numbers. To measure it I would look at how many users save an event or build a route in their first session.

## What I took away

This project took me through the whole design process, from research and user flows to final screens and a UI kit. Next time I would check the dark style for readability in bright daylight, since people use a map outdoors.
```

---

## Перед початком

- Позначки `[КАРТИНКА]`, рядки `Alt:` і `Підпис (курсивом):` у блоки вставляти не треба. Це підказки: де вставити зображення, який alt text до нього написати і який підпис поставити під ним окремим абзацом курсивом.
- Усі картинки в тексті вставляються через панель форматування або `/` → Image. Файл, який ти завантажуєш, спершу піде в `public/images/work/<slug>/`.
- Збережені записи лежать у `content/work/<slug>.mdoc`. Кейс видно на сайті за адресою `/work/<slug>` і закладкою на обкладинці, коли Draft вимкнено.
