const FEED_KEY = "public-posts-v1";

function corsHeaders(env, request) {
  const origin = request.headers.get("Origin") || "*";
  const allowed = env.ALLOWED_ORIGIN || "*";
  return {
    "Access-Control-Allow-Origin": allowed === "*" ? "*" : origin === allowed ? origin : allowed,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Telegram-Bot-Api-Secret-Token, X-Admin-Secret",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function json(data, status, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      ...headers,
    },
  });
}

async function telegramCall(env, method, payload) {
  const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(`Telegram ${method} failed`);
  return result.result;
}

async function storePhoto(env, message) {
  if (!Array.isArray(message.photo) || message.photo.length === 0) return null;
  const largest = message.photo[message.photo.length - 1];
  const file = await telegramCall(env, "getFile", { file_id: largest.file_id });
  const mediaResponse = await fetch(
    `https://api.telegram.org/file/bot${env.TELEGRAM_BOT_TOKEN}/${file.file_path}`
  );
  if (!mediaResponse.ok) throw new Error("Telegram media download failed");

  const mediaKey = `${message.chat.id}/${message.message_id}.jpg`;
  await env.MEDIA.put(mediaKey, mediaResponse.body, {
    httpMetadata: {
      contentType: mediaResponse.headers.get("Content-Type") || "image/jpeg",
      cacheControl: "public, max-age=31536000, immutable",
    },
  });
  return mediaKey;
}

async function ingestPost(env, message) {
  if (String(message.chat?.id) !== String(env.TELEGRAM_CHANNEL_ID)) return;

  let mediaKey = null;
  try {
    mediaKey = await storePhoto(env, message);
  } catch {
    // Текст поста всё равно сохраняется, даже если Telegram временно не отдал медиа.
  }

  const post = {
    id: message.message_id,
    text: message.text || message.caption || "",
    published_at: new Date(message.date * 1000).toISOString(),
    edited_at: message.edit_date ? new Date(message.edit_date * 1000).toISOString() : undefined,
    url: `https://t.me/${env.TELEGRAM_CHANNEL_USERNAME}/${message.message_id}`,
    media_key: mediaKey,
  };

  const current = (await env.FEED.get(FEED_KEY, "json")) || { posts: [] };
  const withoutOldVersion = current.posts.filter((item) => item.id !== post.id);
  const limit = Math.max(1, Math.min(50, Number(env.POST_LIMIT || 12)));
  const posts = [...withoutOldVersion, post]
    .sort((a, b) => a.id - b.id)
    .slice(-limit);

  await env.FEED.put(
    FEED_KEY,
    JSON.stringify({
      version: 1,
      channel: {
        username: env.TELEGRAM_CHANNEL_USERNAME,
        title: "Мастер по волосам — Александра",
      },
      updated_at: new Date().toISOString(),
      posts,
    })
  );
}

function withMediaUrls(feed, requestUrl) {
  const origin = new URL(requestUrl).origin;
  return {
    ...feed,
    posts: (feed.posts || []).map(({ media_key, ...post }) => ({
      ...post,
      media_url: media_key ? `${origin}/media/${encodeURIComponent(media_key)}` : null,
    })),
  };
}

export default {
  async fetch(request, env, context) {
    const url = new URL(request.url);
    const cors = corsHeaders(env, request);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    if (request.method === "GET" && url.pathname === "/posts.json") {
      const feed = (await env.FEED.get(FEED_KEY, "json")) || {
        version: 1,
        channel: { username: env.TELEGRAM_CHANNEL_USERNAME, title: "Kohairr Studio" },
        updated_at: null,
        posts: [],
      };
      return json(withMediaUrls(feed, request.url), 200, {
        ...cors,
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
      });
    }

    if (request.method === "GET" && url.pathname.startsWith("/media/")) {
      const key = decodeURIComponent(url.pathname.slice("/media/".length));
      const object = await env.MEDIA.get(key);
      if (!object) return new Response("Not found", { status: 404, headers: cors });
      const headers = new Headers(cors);
      object.writeHttpMetadata(headers);
      headers.set("ETag", object.httpEtag);
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
      return new Response(object.body, { headers });
    }

    if (request.method === "POST" && url.pathname === "/telegram/webhook") {
      if (
        request.headers.get("X-Telegram-Bot-Api-Secret-Token") !==
        env.TELEGRAM_WEBHOOK_SECRET
      ) {
        return json({ error: "unauthorized" }, 401, cors);
      }
      const update = await request.json();
      const message = update.channel_post || update.edited_channel_post;
      if (message) context.waitUntil(ingestPost(env, message));
      return json({ ok: true }, 200, cors);
    }

    if (request.method === "POST" && url.pathname === "/admin/setup") {
      if (request.headers.get("X-Admin-Secret") !== env.ADMIN_SECRET) {
        return json({ error: "unauthorized" }, 401, cors);
      }
      const webhookUrl = `${url.origin}/telegram/webhook`;
      await telegramCall(env, "setWebhook", {
        url: webhookUrl,
        secret_token: env.TELEGRAM_WEBHOOK_SECRET,
        allowed_updates: ["channel_post", "edited_channel_post"],
        drop_pending_updates: true,
      });
      return json({ ok: true, webhook: webhookUrl }, 200, cors);
    }

    return json(
      {
        service: "Kohairr Telegram Feed",
        endpoints: ["GET /posts.json", "POST /telegram/webhook", "POST /admin/setup"],
      },
      200,
      cors
    );
  },
};