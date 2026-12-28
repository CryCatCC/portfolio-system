# Що вписати й вставити в адмінку Keystatic

Адмінка: `npm run dev`, далі http://localhost:3000/keystatic, колекція Work, кнопка Add. На кожен кейс окремий запис. Тексти англійською, як у чернетках.

Усі файли картинок лежать у `src/assets/cases/<папка кейсу>/`. У кнопці «Choose file» вибирай їх звідти.

## Порядок заповнення (однаковий для всіх кейсів)

1. Поля збоку, зверху вниз: Title, Page address, Role, Year, Order, Tags, Short description, Cover image, Cover description, Sharing image.
2. Draft: лишай увімкненим, поки не перевіриш усе.
3. Текст кейсу в центральному документі: встав заголовок, абзац, а там, де в списку нижче стоїть картинка, натисни `/` і вибери «Image», завантаж файл і впиши опис (alt).
4. Create (зверху праворуч).

У заголовків розділів став «Heading 2». Теги вписуй по одному: натисни Add, впиши слово, ще раз Add для наступного.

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
## Brief

FloverLover is a flower shop that wanted to launch a new service: bouquets made to order and delivered to the customer. The task was to design a landing page that explains the service and leads visitors to place an order. It was a client-style assignment, so the page had to follow a clear list of requirements.

## Research

I started with the audience: who buys and orders flowers most often, and which gender and age groups they belong to. Then I studied competitor sites to see which techniques help users reach their goal. The ones that worked best were clear calls to action, high-quality photos, visible contact details, a palette that matches the brand, and a layout that works on both desktop and mobile.

## Process

After the research I collected references, built wireframes, and only then added the real content and visual design. Working in this order meant the structure was settled before I made any decisions about style.

[КАРТИНКА] form-wireframe-to-final.webp
Alt: Order form wireframe on the left and the final design on the right

## Result

The client received a minimalist landing page that meets every requirement: a first screen with an "Order a bouquet" call to action, a benefits block, a gallery of works with approximate prices, a delivery block, reviews, an order form, and a footer. The gallery notes that every order is priced individually, because the cost depends on the colours chosen for the bouquet. The form collects the name, phone number, number of bouquets, approximate budget, occasion, and a comment.

[КАРТИНКА] gallery.webp
Alt: Gallery of bouquets with approximate prices and category filters

[КАРТИНКА] delivery.webp
Alt: Delivery section with three steps and a map of the delivery area

This project taught me how to build a landing page from research to final design and how to work to a client's requirements.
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
## Brief

CookingCompanion is a web app for food lovers. Users can create a profile, find and save recipes, build meal plans and generate shopping lists. Contributors can publish their own recipes and connect with the community.

## Goals

The project had three goals: give users an easy-to-use platform for storing and organising recipes, help contributors showcase their cooking expertise and engage with food enthusiasts, and make cooking enjoyable, efficient and inspiring for everyone.

## Research and user flows

I started by researching the audience and competitors, then collected references to set the visual direction. Next I mapped the user journey from entering the website to completing key actions. I built user flows for both main personas, the home cook and the recipe contributor, including registration and creating a meal plan.

[КАРТИНКА] meal-plan-flow.webp
Alt: User flow diagram for creating a meal plan

## Design

From the flows I moved to wireframes for the key pages: the profile, the meal plan calendar and the dish creation form. After that came the final screens. The home page leads with search ("Cook with pleasure, plan with ease!"), the profile collects the user's recipes, the meal plan lets them plan dishes day by day, and the sign up, sign in and password recovery screens complete the journey. I also adapted the design for mobile and tablet.

[КАРТИНКА] meal-plan-wireframe-to-final.webp
Alt: Meal plan calendar wireframe on the left and the final design on the right

[КАРТИНКА] mobile.webp
Alt: Mobile screens of the home page with search and meal categories

## Result

The result is a complete set of screens for a recipe web app that covers finding recipes, saving your own and planning what to cook and when. This project took me through the whole design process, from research and user flows to responsive final screens.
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
## The problem

In large cities it can be difficult to find cultural events. Information is scattered across different websites, social media pages and local posters, so people often miss interesting concerts, exhibitions or festivals simply because they don't know about them.

## The solution

My task was to help people discover cultural events in their city and make it easy to find exhibitions, concerts, festivals and workshops nearby without searching across multiple sources. I designed Cultural Map, a mobile app that shows all events on one interactive map. Users can filter events by category, save favourites and build personal routes, in their own city or for a trip to the other side of the planet. Onboarding is quick: phone number authentication and location detection let users start exploring events around them immediately.

## Process

The work followed three stages. Discovery and analysis covered personas, competitive analysis and user flows. The UX stage covered information architecture, wireframes, an interactive prototype and user interviews and testing. The UI stage covered the visual concept, a design system, the interface, prototyping and rules for animations.

[КАРТИНКА] process.webp
Alt: Three stages of the work: discovery and analysis, UX and UI

## Design

The visual style is dark and cinematic, built on photography of live events, a white and blue palette and the Mukta typeface in Regular and SemiBold. The main flow starts with sign-up by phone number and an SMS code, or through Telegram and Viber. After that the user finds events on the map or through search by category, date and location, opens an event page with its description, date, address and price, adds it to a route, edits the route and saves it for later.

[КАРТИНКА] ui-kit.webp
Alt: UI kit with the logo, colour palette and the Mukta typeface

[КАРТИНКА] event-flow.webp
Alt: Screens for finding an event on the map and adding it to a route

## Result

The result is a convenient mobile app that gathers cultural events in one place and turns finding an event into a few taps. This project took me through the whole design process, from research and user flows to final screens and a UI kit.
```

---

## Перед початком

- Позначки `[КАРТИНКА]` і рядки `Alt:` у блоки вставляти не треба, це підказки, куди вставити зображення.
- Усі картинки в тексті вставляються через `/` → Image. Файл, який ти завантажуєш, спершу піде в `public/images/work/<slug>/`.
- Сторінок кейсів на сайті ще немає (`/work/<slug>`). Записи в адмінці з'являться в `content/work/`, а на сайті їх буде видно, коли ми зробимо ці сторінки.
