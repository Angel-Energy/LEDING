# KOHAIRR Studio — сайт мастера по волосам

Лендинг для парикмахера-колориста Александры Кондратьевой (Новосибирск)
с блогом-лентой Telegram-канала `@kohair777`.

- **Фронтенд:** React 19 + TypeScript + Vite 7 + Tailwind CSS v4
  (сборка в один HTML-файл через `vite-plugin-singlefile`)
- **Блог:** реальные посты канала — снапшот, встроенный в сборку
  (фото и видео лежат локально в `public/tg/`), плюс опциональный
  live-режим через Cloudflare Worker и fallback-данные

## Структура проекта

```
├── index.html                  # входная страница, SEO-мета, подключение шрифтов
├── vite.config.ts              # алиас @ → src, base '/LEDING/' для GitHub Pages,
│                               #   singlefile-сборка, dev-прокси /tg-proxy → t.me
├── tsconfig.json               # strict TS
├── package.json
├── .env.example                # VITE_TG_PROXY_URL — URL воркера (опционально)
├── .github/workflows/deploy.yml# сборка и деплой на GitHub Pages + автообновление
│                               #   постов по расписанию (каждые 3 часа)
│
├── public/
│   ├── images/                 # ВСЕ изображения сайта (не инлайнятся в HTML!)
│   │   ├── hero.jpg            # портрет в первом экране
│   │   ├── alexandra.jpg       # аватар канала/фолбэк, фото в About
│   │   ├── silk.jpg            # фоновая текстура Hero и CTA
│   │   ├── portrait-bw.jpg     # портрет (секция About)
│   │   ├── ornament.jpg        # декоративный орнамент
│   │   ├── work-*.jpg          # фото работ: airtouch, blond, toning,
│   │   │                       #   layers, creative (5 шт.)
│   │   └── ba/                 # сюда кладутся пары «до/после»
│   │       └── README.txt      # инструкция
│   └── tg/                     # медиа постов Telegram-канала
│                               #   (скачиваются скриптом автоматически)
│
├── scripts/
│   └── fetch-telegram.mjs      # парсер t.me/s → снапшот + медиа в public/tg/
│
├── worker/                     # Cloudflare Worker — live-прокси t.me
│   ├── README.md               # инструкция по деплою
│   └── index.js                # GET /fetch?url=... → t.me с CORS
│
├── src/
│   ├── main.tsx                # точка входа React
│   ├── App.tsx                 # композиция секций + роутинг #privacy
│   ├── index.css               # тема Tailwind v4 (@theme), утилиты, зерно
│   ├── data/                   # ВЕСЬ контент сайта — правится здесь
│   │   ├── content.ts          # услуги, прайс, ссылки, адрес, канал
│   │   ├── telegramSnapshot.ts # ⚙️ сгенерирован fetch-telegram.mjs — не править
│   │   ├── telegramFallback.ts # резервные посты, если снапшот пуст
│   │   └── beforeAfter.ts      # пары «до/после» (сейчас пусто)
│   ├── lib/
│   │   ├── lenis.ts            # плавный скролл + scrollToSection
│   │   ├── telegram.ts         # загрузка ленты: снапшот → live → fallback,
│   │   │                       #   парсер HTML t.me, кэш в sessionStorage
│   │   └── proxyConfig.ts      # VITE_TG_PROXY_URL / localStorage tg-proxy-url
│   ├── utils/
│   │   ├── cn.ts               # clsx + tailwind-merge
│   │   └── asset.ts            # добавляет base сайта к путям из public/
│   └── components/             # секции лендинга (по одному файлу на секцию)
│       ├── Nav.tsx             # шапка: логотип, меню, мобильное меню, scrollspy
│       ├── Hero.tsx            # первый экран
│       ├── Marquee.tsx         # бегущая строка
│       ├── About.tsx           # обо мне, образование, опыт
│       ├── Trust.tsx           # блок доверия (цифры/факты)
│       ├── Principles.tsx      # принципы работы
│       ├── Services.tsx        # услуги-карточки
│       ├── InlineCta.tsx       # встроенный призыв к действию
│       ├── AirTouch.tsx        # отдельный блок про Air Touch
│       ├── PriceList.tsx       # прайс по группам
│       ├── Works.tsx           # портфолио работ
│       ├── BeforeAfter.tsx     # сравнение «до/после» (скрыт, пока нет пар)
│       ├── CaseStories.tsx     # истории клиентов
│       ├── TelegramFeed.tsx    # блог: лента постов канала (3 свежих + архив)
│       ├── FAQ.tsx             # вопросы-ответы
│       ├── Personas.tsx        # «для кого»-сегменты
│       ├── CTA.tsx             # финальный призыв, контакты, карта 2ГИС
│       ├── Footer.tsx          # футер: навигация, соцсети
│       ├── Privacy.tsx         # страница политики (#privacy)
│       ├── Reveal.tsx          # обёртка scroll-анимации появления
│       └── icons.tsx           # SVG-иконки (Instagram и др.)
```

## Как контент попадает на сайт

| Что | Где правится | Как обновляется |
|---|---|---|
| Услуги, прайс, адрес, ссылки | `src/data/content.ts` | вручную + `npm run build` |
| Посты блога | `src/data/telegramFallback.ts` | вручную (резерв) |
| Посты + медиа канала | `scripts/fetch-telegram.mjs` → `telegramSnapshot.ts` + `public/tg/` | автоматически при `npm run build` (prebuild) |
| Фото «до/после» | `public/images/ba/` + `src/data/beforeAfter.ts` | добавить файлы + объект в массив |

## Запуск

```bash
npm install
npm run dev        # dev-сервер (лента в dev пробует live через /tg-proxy)
npm run build      # prebuild обновит снапшот канала → сборка → dist/
npm run preview    # предпросмотр сборки
npm run tg:fetch   # только обновить снапшот, без сборки
```

## Как работает блог

1. При `npm run build` скрипт `fetch-telegram.mjs` скачивает ~20 последних
   постов `t.me/s/kohair777`, медиа — в `public/tg/`, данные — в
   `src/data/telegramSnapshot.ts`. Снапшот встроен в бандл — сайт показывает
   реальные посты даже без сети и без воркера.
2. В dev-режиме и при настроенном `VITE_TG_PROXY_URL` лента дополнительно
   пробует live-загрузку `t.me/s/kohair777` (HTML-парсер в `src/lib/telegram.ts`)
   и догружает архив по кнопке «Показать старше».
3. Если live недоступен — показывается снапшот; если пуст и он —
   `telegramFallback.ts`.

## Публикация на GitHub Pages

Сайт автоматически публикуется по адресу:
**https://angel-energy.github.io/LEDING/**

- `vite.config.ts` задаёт `base: '/LEDING/'` (можно переопределить через
  переменную окружения `VITE_BASE`, например `VITE_BASE=/` для своего домена).
- Пути к локальным файлам из `public/` оборачиваются в `asset()` из
  `src/utils/asset.ts`, чтобы картинки и видео работали в подпапке `/LEDING/`.
- Workflow `.github/workflows/deploy.yml` при каждом push в `main`, по кнопке
  и по расписанию (каждые 3 часа) запускает `npm run build` (вместе с
  `prebuild`-обновлением ленты Telegram) и выкладывает `dist/` на Pages.
- В настройках репозитория: **Settings → Pages → Build and deployment →
  Source: GitHub Actions**.

## Подключение live-ленты Telegram (опционально)

1. Задеплоить `worker/` — инструкция в `worker/README.md`.
2. В корне сайта создать `.env`:
   ```env
   VITE_TG_PROXY_URL=https://<worker>.<account>.workers.dev
   ```
3. `npm run build`. Без переменной сайт полностью работает на снапшоте —
   live нужен только для догрузки глубокого архива.

## Важные нюансы

- **`public/` не инлайнится** в singlefile-сборку — при деплое
  нужна вся папка `public/` (включая `public/tg/`) рядом с HTML.
- **`beforeAfterPairs` пуст** — секция «До/После» скрыта до добавления пар.
- **Тема светлая** («paper & ink», коралловый акцент `#d97757`), несмотря на
  имена токенов `black`/`silver` — это осознанный ре-скин тёмной темы.
