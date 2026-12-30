# Що вписати й вставити в адмінку Keystatic

Адмінка: `npm run dev`, далі http://localhost:3000/keystatic, колекція Work, кнопка Add. На кожен кейс окремий запис. Тексти англійською, як у чернетках.

Усі файли картинок лежать у `src/assets/cases/<папка кейсу>/`. У кнопці «Choose file» вибирай їх звідти.

## Порядок заповнення (однаковий для всіх кейсів)

1. Поля збоку, зверху вниз: Title, Page address, Role, Year, Order, Tags, Short description, Cover image, Cover description, Sharing image.
2. Draft: лишай увімкненим, поки не перевіриш усе.
3. Текст кейсу в центральному документі: встав заголовок, абзац, а там, де в списку нижче стоїть картинка, натисни `/` і вибери «Image», завантаж файл і впиши опис (alt).
4. Create (зверху праворуч).

У заголовків `##` став «Heading 2», у заголовків `###` (Decision 1–3) «Heading 3», через панель форматування, а не символами. Теги вписуй по одному: натисни Add, впиши слово, ще раз Add для наступного.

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

### Decision 1: wireframes before visual design

I started with the audience, who orders flowers most often, and with competitor sites to see what helps users reach their goal. The ones that worked best had clear calls to action, high-quality photos, visible contact details, a palette that matches the brand and a layout that works on desktop and mobile. I collected references, built wireframes, and only then added real content and style. This way the structure was settled before I made any decisions about looks.

[КАРТИНКА] form-wireframe-to-final.webp
Alt: Order form wireframe on the left and the final design on the right

Підпис (курсивом): Left: the wireframe of the order form, where the fields and their order were settled. Right: the final design with the same structure in the brand colours.

### Decision 2: approximate prices in the gallery

Every bouquet is made to order, and its cost depends on the colours chosen. Exact prices would be misleading, so the gallery shows approximate prices and says that every order is priced individually. Visitors still get an idea of the budget before they ask.

[КАРТИНКА] gallery.webp
Alt: Gallery of bouquets with approximate prices and category filters

Підпис (курсивом): The gallery shows approximate prices and category filters, so visitors can judge the budget before they ask.

### Decision 3: a short order form

The form asks only for what the florist needs to start: name, phone number, number of bouquets, approximate budget, occasion and a comment. Budget and occasion help to pick the flowers, and the rest keeps the form quick to fill in.

[КАРТИНКА] delivery.webp
Alt: Delivery section with three steps and a map of the delivery area

Підпис (курсивом): Delivery in three steps and a map of the delivery area answer how and where a bouquet will arrive.

## Result

The result is a minimalist landing page that meets every requirement: a first screen with an "Order a bouquet" call to action, a benefits block, a gallery of works with approximate prices, a delivery block, reviews, an order form and a footer. The page was not launched, so there are no live numbers. My mentor and other students on the course reviewed it. To measure it in real life I would look at the share of visitors who submit the form and at how many orders need a clarifying call about the price.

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

- Позначки `[КАРТИНКА]` і рядки `Alt:` у блоки вставляти не треба, це підказки, куди вставити зображення.
- Усі картинки в тексті вставляються через `/` → Image. Файл, який ти завантажуєш, спершу піде в `public/images/work/<slug>/`.
- Сторінок кейсів на сайті ще немає (`/work/<slug>`). Записи в адмінці з'являться в `content/work/`, а на сайті їх буде видно, коли ми зробимо ці сторінки.
