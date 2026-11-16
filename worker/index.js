/**
 * Cloudflare Worker — HTTP-прокси для Telegram.
 * Забирает HTML с t.me/s/<channel> со стороны Cloudflare
 * (оттуда t.me не блокируется) и отдаёт браузеру с CORS.
 *
 * Инструкция по деплою:
 * 1. Зайди на https://dash.cloudflare.com → Workers & Pages → Create application → Start with Hello World! → Deploy
 * 2. Замени содержимое index.js на этот код
 * 3. Нажми Deploy
 * 4. Пропиши домен вида xxx.workers.dev в VITE_TG_PROXY_URL (.env) и пересобери сайт
 */

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

/** Разрешённые хосты — Worker не должен становиться открытым прокси */
const ALLOWED_HOSTS = ['t.me', 'web.telegram.org'];

export default {
  async fetch(request) {
    const url = new URL(request.url);

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: CORS });
    }

    // Проксируем /fetch?url=...
    const target = url.searchParams.get('url');
    if (!target) {
      return json({ error: 'missing url parameter' }, 400);
    }

    let parsed;
    try {
      parsed = new URL(target);
    } catch {
      return json({ error: 'invalid url' }, 400);
    }

    if (parsed.protocol !== 'https:' || !ALLOWED_HOSTS.includes(parsed.hostname)) {
      return json({ error: 'host not allowed' }, 403);
    }

    try {
      const response = await fetch(target, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        },
        cf: { cacheTtl: 300 }, // кэш на 5 минут
      });

      const ct = response.headers.get('content-type') || 'text/html; charset=utf-8';

      return new Response(response.body, {
        status: response.status,
        headers: { 'Content-Type': ct, ...CORS },
      });
    } catch {
      return json({ error: 'proxy_failed' }, 502);
    }
  },
};

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS },
  });
}
