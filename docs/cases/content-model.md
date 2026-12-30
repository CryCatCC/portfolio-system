# Контент-модель кейсу

Таблиця для промпта встановлення Keystatic. Значення взяті з трьох реальних кейсів (`docs/cases/`). Тексти кейсів лежать у файлах `flower-shop.md`, `recipes.md`, `cultural-map.md`.

## Поля

| Поле | Тип | Навіщо |
| --- | --- | --- |
| Назва | рядок тексту | Заголовок картки і сторінки |
| Адреса (slug) | рядок латиницею | Частина адреси: `/work/<slug>` |
| Роль | рядок тексту | Що я робила в проєкті |
| Рік | ціле число | Коли зроблено |
| Порядок | ціле число, без повторів | Місце кейсу в списку |
| Теги | список рядків (1–3, кожен окремий рядок) | Платформа й тип, мітки на картці |
| Короткий опис | рядок тексту, 1–2 короткі речення в один рядок | Текст картки й опис для пошуковиків |
| Обкладинка | картинка (співвідношення 3/2) | Картинка картки |
| Опис обкладинки (alt) | рядок тексту | Для скрінрідера й на випадок, коли картинка не завантажилась |
| Текст кейсу | текст з форматуванням і картинками | Основний зміст за каркасом: In short, The task and constraints, My role, Key decisions (Decision 1–3), Result, What I took away; 2–4 картинки |
| Чернетка | галочка | Чи показувати кейс на сайті |
| Картинка для шерингу (OG) | картинка 1200×630, JPG | Що бачать у месенджері, коли діляться посиланням |

## Значення трьох кейсів

| Поле | Flower Shop | Recipe Discovery | Cultural Map |
| --- | --- | --- | --- |
| Назва | FloverLover: bouquet delivery landing page | CookingCompanion: recipe app with a meal planner | Cultural Map: mobile app for local events |
| Адреса | `flower-shop` | `recipes` | `cultural-map` |
| Роль | UI/UX Designer | UI/UX Designer | UI/UX Designer |
| Рік | 2025 | 2025 | 2025 |
| Порядок | 1 | 2 | 3 |
| Теги | Web, Landing, Research | Web, Planner, Research | Mobile, Map, Research |
| Короткий опис | A landing page that introduces a new service: custom bouquets delivered to the door. | A web app for storing recipes, planning meals and sharing cooking experiences. | A mobile app that brings cultural events together on one interactive map. |
| Обкладинка | `cover.webp` (перший екран лендінгу) | `cover.webp` (перший екран сайту) | `cover.webp` (екран із мапою) |
| Опис обкладинки | Landing page first screen with the "Order a bouquet" button | CookingCompanion home page on a laptop screen with a recipe search | Cultural MAP logo and the app's welcome screen on a phone, with a traveller in the background |
| Текст кейсу | Brief, Research, Process, Result | Brief, Research, Process, Result | Brief, Research, Process, Result |
| Чернетка | увімкнено, поки немає картинок | увімкнено, поки немає картинок | увімкнено, поки немає картинок |
| Картинка для шерингу | `ogImage.jpg` | `ogImage.jpg` | `ogImage.jpg` |

Описи обкладинок і назви-пояснення чернеткові: перевір, що вони відповідають справжнім екранам.

## Чи вистачає полів

Так. Окремого поля для посилання на прототип не потрібно: у кейсах його не показуємо. Нове поле можна додати пізніше одним промптом.
