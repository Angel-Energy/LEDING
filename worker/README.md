# Cloudflare Worker — Telegram proxy

HTTP-прокси, который забирает HTML превью Telegram-канала со стороны Cloudflare (оттуда `t.me` не блокируется) и отдаёт браузеру с CORS-заголовками.

## Быстрый старт

### 0. Разблокировать домены Cloudflare (нужно один раз)

Чтобы `*.workers.dev` открывался из РФ, добавь домены в любое обходное ПО (например, [zapret](https://github.com/Flowseal/zapret-discord-youtube/)):

```
cloudflare.com
cloudflare.dev
workers.dev
```

Без этого шага Worker может не открыться в браузере.

### 1. Деплой на Cloudflare (бесплатно, ~5 минут)

1. Зайди на https://dash.cloudflare.com → **Workers & Pages** → **Create application** → **Create Worker** → **Deploy**
2. Нажми **Edit code** → замени содержимое `index.js` на код из `index.js` в этой папке
3. Нажми **Deploy**
4. Скопируй домен из поля справа (например `kohairr-proxy-abc123.workers.dev`)

### 2. Подключить к сайту

Вариант А — через `.env` (для прода):
```bash
# файл .env в корне проекта
VITE_TG_PROXY_URL=https://kohairr-proxy-abc123.workers.dev
```

Вариант Б — через localStorage (для отладки без пересборки):
Открой консоль браузера (F12) на странице сайта:
```js
localStorage.setItem("tg-proxy-url", "https://kohairr-proxy-abc123.workers.dev")
location.reload()
```

После этого в шапке ленты должен загореться зелёный индикатор **live**.

## Код Worker'а

Содержимое `index.js` — готовый к деплою код. Никаких зависимостей, один файл.

```js
export default {
  async fetch(request) {
    // ... CORS + прокси /fetch?url=...
  }
}
```

## Как это работает

```
Браузер (localhost) → Cloudflare Worker (.workers.dev) → t.me/s/kohair777
        ↑                  (не блокируется)                    ↑
      из РФ                              (работает со стороны Cloudflare)
```

- Workers.dev домены не блокируются в РФ
- Cloudflare сервера находятся вне России и видят t.me
- Кэш ответа — 5 минут (cf: cacheTtl: 300)

## Деплой через wrangler (опционально)

Если установлен `wrangler`:

```bash
npx wrangler deploy index.js --name kohairr-proxy
```

## Решение проблем

| Проблема | Решение |
|----------|---------|
| Бейдж показывает «офлайн» | Убедись, что Worker деплоится и домен доступен в браузере |
| `t.me` timeout | Проверь, что Worker реально видит t.me (Cloudflare DC обычно работает) |
| CORS ошибка | Worker отдаёт `Access-Control-Allow-Origin: *` — проверь URL (без слэша в конце) |
| В логах `522` | Твой прокси не может достучаться до t.me — убедись, что Worker на аккаунте Cloudflare |

## Поддержка

Если что-то не работает — проверь:
1. Worker деплойится без ошибок в Cloudflare dashboard
2. Домен открывается в браузере (должно быть `{"error":"missing url parameter"}`)
3. URL указан без завершающего слэша: `https://xxx.workers.dev`, не `https://xxx.workers.dev/`
