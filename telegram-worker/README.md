# Автоматическая лента Telegram для KOHAIRR

Этот Worker получает новые посты канала через официальный Telegram Bot API,
сохраняет JSON в Cloudflare KV и фотографии в R2. Токен бота никогда не попадает
в браузер или исходный код сайта.

`tg-ws-proxy` здесь не используется: он поднимает локальный MTProto-прокси для
Telegram Desktop и не предоставляет HTTP API с постами для сайта.

## 1. Подготовить Telegram

1. Создайте бота через `@BotFather`.
2. Добавьте бота администратором в канал `@kohair777`. Права на публикацию не нужны.
3. Опубликуйте тестовый пост. Числовой ID канала имеет вид `-100...`.

## 2. Подготовить Cloudflare

```bash
npm install -g wrangler
wrangler login
cd telegram-worker
wrangler kv namespace create FEED
wrangler r2 bucket create kohairr-telegram-media
```

Вставьте ID KV в `wrangler.toml`, затем задайте секреты:

```bash
wrangler secret put TELEGRAM_BOT_TOKEN
wrangler secret put TELEGRAM_CHANNEL_ID
wrangler secret put TELEGRAM_WEBHOOK_SECRET
wrangler secret put ADMIN_SECRET
wrangler deploy
```

Для `TELEGRAM_WEBHOOK_SECRET` и `ADMIN_SECRET` используйте разные длинные случайные строки.

## 3. Зарегистрировать webhook

После deploy выполните запрос к доступному адресу Worker:

```bash
curl -X POST "https://kohairr-telegram-feed.<account>.workers.dev/admin/setup" \
  -H "X-Admin-Secret: <ADMIN_SECRET>"
```

Worker сам обратится к Telegram и зарегистрирует webhook.

## 4. Подключить сайт

Создайте `.env` в корне сайта:

```env
VITE_TELEGRAM_FEED_URL=https://kohairr-telegram-feed.<account>.workers.dev
```

Затем пересоберите сайт:

```bash
npm run build
```

Новые публикации будут появляться автоматически. Bot API начинает получать посты
с момента регистрации webhook; старые публикации остаются в локальном fallback.