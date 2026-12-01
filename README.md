# Nexcent — адаптивный лендинг

Вёрстка макета [Responsive Landing Page Design | Agency Website UI Design (Figma Community)](https://www.figma.com/design/9hd1wZ9Ja09ztOjUuVNxvU/Responsive-Landing-Page-Design-%7C-Website-Home-Page-Design-%7C-Agency-Website-UI-Design-(Community)?node-id=0-1) на чистом HTML, CSS и SCSS.

- **Демо (GitHub Pages):** https://semavelieva4-creator.github.io/nexcent-landing/
- **Репозиторий:** https://github.com/semavelieva4-creator/nexcent-landing

![Превью лендинга](assets/img/preview.png)

## Стек

| Технология | Где используется |
|---|---|
| HTML5 (семантика, ARIA) | `index.html` |
| SCSS (dart-sass, `@use`) | `scss/` — 20 партиалов, собираются в `css/style.css` |
| БЭМ | все классы: `block__element--modifier` |
| Медиазапросы | 4 точки перелома, без CSS-фреймворков |
| Vanilla JS | `js/main.js` — меню, тень шапки, валидация формы |

## Структура

```
.
├── index.html              # разметка страницы + inline-спрайт иконок
├── css/
│   ├── style.css           # результат сборки SCSS (закоммичен)
│   └── fonts.css           # @font-face с локальными woff2
├── scss/
│   ├── abstracts/          # переменные, миксины
│   ├── base/               # reset, типографика
│   ├── layout/             # контейнер, шапка, подвал
│   ├── components/         # кнопки, логотип, карточки, иконки
│   ├── sections/           # секции лендинга
│   └── main.scss           # точка входа
├── js/main.js
└── assets/
    ├── fonts/              # Inter (woff2, latin + cyrillic)
    └── img/                # SVG-иллюстрации, favicon, превью
```

## Адаптивность

| Диапазон | Поведение |
|---|---|
| ≥ 1200px | контейнер 1152px, hero в две колонки, 3 карточки в ряд |
| 992–1199px | hero в одну колонку, карточки 2 в ряд, бургер-меню |
| 768–991px | уменьшенные отступы и типографика, сетки в 1–2 колонки |
| < 576px | одна колонка, компактная шапка, крупные тач-таргеты |

## Сборка

```bash
npm install          # sass
npm run sass         # scss/main.scss -> css/style.css
npm run sass:watch   # режим наблюдения
```

Без Node.js (если установлен dart-sass):

```bash
sass scss/main.scss css/style.css --style=expanded
```

## Что реализовано

- Семантическая разметка (`header`, `main`, `section`, `footer`, `blockquote`) и ARIA-атрибуты.
- Доступность: skip-link, `focus-visible`, `aria-expanded` у бургера, `aria-live` у формы.
- Мобильное меню с закрытием по Esc и по клику на ссылку.
- Валидация формы подписки с сообщением об ошибке.
- `prefers-reduced-motion` — отключение анимаций.
- Локальные шрифты (без внешних CDN) и SVG-иллюстрации (без растровых ассетов).

## Автор

Проект выполнен в рамках учебного задания, декабрь 2026.
