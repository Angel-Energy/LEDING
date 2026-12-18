#!/usr/bin/env node
/**
 * Автообновление Telegram-ленты: качает посты канала, скачивает медиа
 * в public/tg/ и генерирует src/data/telegramSnapshot.ts.
 *
 * Запуск:  node scripts/fetch-telegram.mjs [--pages N] [--max-video-mb N] [--check]
 * Встроен в сборку через npm-скрипт prebuild.
 */

import { mkdirSync, writeFileSync, existsSync, readFileSync, readdirSync, unlinkSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { parse as parseHtml } from "node-html-parser";

const CHANNEL = "kohair777";
const PREVIEW = `https://t.me/s/${CHANNEL}`;
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const ROOT = path.resolve(import.meta.dirname, "..");
const MEDIA_DIR = path.join(ROOT, "public", "tg");
const OUT_FILE = path.join(ROOT, "src", "data", "telegramSnapshot.ts");

const args = process.argv.slice(2);
const argNum = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? Number(args[i + 1]) : dflt;
};

// По умолчанию тянем ВЕСЬ канал: скрипт идёт по страницам, пока есть
// курсор `before` (см. fetchFeed). Запас страниц большой — остановка
// происходит по исчерпанию архива, а не по этому числу.
const PAGES = argNum("--pages", 100);
const MAX_VIDEO_MB = argNum("--max-video-mb", 12);
const CHECK_ONLY = args.includes("--check");
/** Сколько медиа скачивать на пост (альбомы бывают по 10 фото) */
const MAX_MEDIA_PER_POST = 4;

const TIMEOUT = 25000;

/* ---------------- утилиты ---------------- */

function log(...parts) {
  console.log("[tg]", ...parts);
}

function fail(message) {
  console.error("[tg] ОШИБКА:", message);
  process.exit(1);
}

async function getText(url, timeout = TIMEOUT) {
  // t.me периодически рвёт соединение (DPI/нестабильный маршрут) —
  // делаем до 3 попыток с нарастающей паузой.
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA, "Accept-Language": "ru,en;q=0.9" },
        signal: AbortSignal.timeout(timeout),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} на ${url.slice(0, 80)}`);
      return await res.text();
    } catch (err) {
      lastErr = err;
      if (attempt < 2) await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    }
  }
  throw lastErr;
}

function bgUrl(style = "") {
  const m = style.match(/background-image:\s*url\(['"]?(https:[^'")]+)['"]?\)/);
  return m ? m[1] : "";
}

/** Текст поста: берём самый вложенный .js-message_text (Telegram дублирует обёртку) */
function readText(node) {
  const all = node.querySelectorAll(".js-message_text");
  const el = all.length ? all[all.length - 1] : node.querySelector(".tgme_widget_message_text");
  if (!el) return "";

  const clone = el.clone();
  clone.querySelectorAll(".copyonly, .tgme_widget_message_reactions").forEach((n) => n.remove());
  clone.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));

  return (clone.text || clone.structuredText || "")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/* ---------------- разбор страницы ---------------- */

function parsePage(html) {
  // ВАЖНО: blockTextElements ломает дерево в node-html-parser (теряются
  // соседние узлы) — переносы строк обрабатываем вручную в readText().
  const doc = parseHtml(html);
  const posts = [];
  const seen = new Set();

  for (const node of doc.querySelectorAll("[data-post]")) {
    const m = (node.getAttribute("data-post") || "").match(/^[^/]+\/(\d+)$/);
    if (!m) continue;
    const postId = m[1];

    const images = [];
    for (const wrap of node.querySelectorAll(".tgme_widget_message_photo_wrap")) {
      const url = bgUrl(wrap.getAttribute("style") || "");
      if (url && !images.includes(url)) images.push(url);
    }

    const videoEl = node.querySelector("video");
    const videoSrc = videoEl
      ? videoEl.getAttribute("src") || videoEl.querySelector("source")?.getAttribute("src") || ""
      : "";
    const poster = videoEl
      ? bgUrl(node.querySelector(".tgme_widget_message_video")?.getAttribute("style") || "") ||
        videoEl.getAttribute("poster") ||
        ""
      : "";
    const duration = node.querySelector(".tgme_widget_message_video_duration")?.text.trim() || "";

    const text = readText(node);
    // Посты с медиа, которые веб-превью Telegram не рендерит (сторис,
    // видео-сообщения и т.п.): контента нет, но пост существует —
    // показываем карточку-заглушку со ссылкой на оригинал.
    const notSupported =
      node.classList.contains("text_not_supported_wrap") ||
      !!node.querySelector(".message_media_not_supported");
    if (!text && images.length === 0 && !videoSrc && !notSupported) continue;

    const existing = posts.find((p) => p.postId === postId);
    if (existing) {
      images.forEach((u) => {
        if (!existing.images.includes(u)) existing.images.push(u);
      });
      if (!existing.videoSrc && videoSrc) {
        existing.videoSrc = videoSrc;
        existing.poster = poster;
        existing.duration = duration;
      }
      continue;
    }

    if (seen.has(postId)) continue;
    seen.add(postId);

    posts.push({
      postId,
      text: text || (notSupported ? "Публикация доступна только в Telegram" : ""),
      date: node.querySelector("time[datetime]")?.getAttribute("datetime") || "",
      link: `https://t.me/${CHANNEL}/${postId}`,
      images: images.slice(0, MAX_MEDIA_PER_POST),
      videoSrc,
      poster,
      duration,
      views: node.querySelector(".tgme_widget_message_views")?.text.trim() || "",
    });
  }

  const meta = {
    name: doc.querySelector(".tgme_widget_message_owner_name span")?.text.trim() || "",
    avatar: doc.querySelector(".tgme_widget_message_user_photo img")?.getAttribute("src") || "",
  };
  const before = doc.querySelector("[data-before]")?.getAttribute("data-before") || "";

  return { posts, meta, before };
}

async function fetchFeed(pages) {
  const all = [];
  const seen = new Set();
  let meta = { name: "", avatar: "" };
  let before = "";

  for (let i = 0; i < pages; i++) {
    const url = before ? `${PREVIEW}?before=${before}` : PREVIEW;
    try {
      const page = parsePage(await getText(url));
      if (page.posts.length === 0) break;
      for (const post of page.posts) {
        if (seen.has(post.postId)) continue;
        seen.add(post.postId);
        all.push(post);
      }
      meta = page.meta.name ? page.meta : meta;
      before = page.before;
      log(`страница ${i + 1}: +${page.posts.length} постов (всего ${all.length}), before=${before || "нет"}`);
      if (!before) break;
    } catch (err) {
      log(`страница ${i + 1} недоступна: ${err.message}`);
      break;
    }
  }

  // Страницы приходят «новая → старая», внутри страницы — по возрастанию.
  // Приводим к единому порядку: свежие посты первыми (как в чате/ленте).
  all.sort((a, b) => Date.parse(b.date || "") - Date.parse(a.date || "") || 0);

  return { posts: all, meta, before };
}

/* ---------------- скачивание медиа ---------------- */

const IMAGE_EXTS = [".jpg", ".png", ".webp", ".gif"];

async function download(url, dir, baseName, kind) {
  // Имя файла стабильное (привязано к посту и месту медиа, а не к
  // подписанной CDN-ссылке Telegram, которая меняется при каждом запросе).
  const exts = kind === "video" ? [".mp4"] : IMAGE_EXTS;
  for (const ext of exts) {
    if (existsSync(path.join(dir, baseName + ext))) {
      return { file: `/tg/${baseName}${ext}`, bytes: 0, cached: true };
    }
  }

  const res = await fetch(url, {
    headers: { "User-Agent": UA },
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const type = res.headers.get("content-type") || "";
  const length = Number(res.headers.get("content-length") || 0);

  if (kind === "video" && length > MAX_VIDEO_MB * 1024 * 1024) {
    throw new Error(`видео ${Math.round(length / 1048576)} МБ больше лимита ${MAX_VIDEO_MB} МБ`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  const finalExt =
    kind === "video"
      ? ".mp4"
      : type.includes("png")
        ? ".png"
        : type.includes("webp")
          ? ".webp"
          : type.includes("gif")
            ? ".gif"
            : ".jpg";
  const finalName = baseName + finalExt;

  await writeFile(path.join(dir, finalName), buf);
  return { file: `/tg/${finalName}`, bytes: buf.length, cached: false };
}

async function downloadMedia(posts, dir) {
  let downloaded = 0;
  let bytes = 0;
  let skipped = 0;

  for (const post of posts) {
    const base = post.postId;

    for (const [index, url] of post.images.entries()) {
      try {
        const r = await download(url, dir, `${base}-${index + 1}`, "image");
        post.localImages.push(r.file);
        if (!r.cached) {
          downloaded++;
          bytes += r.bytes;
        }
      } catch (err) {
        skipped++;
        log(`  фото ${base} пропущено: ${err.message}`);
      }
    }

    if (post.poster) {
      try {
        post.localPoster = (await download(post.poster, dir, `${base}-p`, "image")).file;
      } catch {
        post.localPoster = "";
      }
    }

    if (post.videoSrc) {
      try {
        post.localVideo = (await download(post.videoSrc, dir, `${base}-v`, "video")).file;
      } catch (err) {
        skipped++;
        log(`  видео ${base} пропущено: ${err.message}`);
      }
    }
  }

  log(`медиа: скачано ${downloaded} файлов (${(bytes / 1048576).toFixed(1)} МБ), пропущено ${skipped}`);
}

/** Удаляет из public/tg файлы, на которые больше не ссылается снапшот. */
function cleanupMedia(dir, posts) {
  const keep = new Set();
  for (const post of posts) {
    post.localImages.forEach((file) => keep.add(path.basename(file)));
    if (post.localPoster) keep.add(path.basename(post.localPoster));
    if (post.localVideo) keep.add(path.basename(post.localVideo));
  }

  let removed = 0;
  if (existsSync(dir)) {
    for (const name of readdirSync(dir)) {
      if (!keep.has(name)) {
        unlinkSync(path.join(dir, name));
        removed++;
      }
    }
  }
  if (removed > 0) log(`медиа: удалено устаревших файлов — ${removed}`);
}

/* ---------------- генерация модуля ---------------- */

function toModule({ posts, meta, before }) {
  const data = posts.map((p) => ({
    id: `tg-${p.postId}`,
    text: p.text,
    date: p.date,
    link: p.link,
    images: p.localImages,
    video: p.localVideo
      ? { src: p.localVideo, poster: p.localPoster || undefined, duration: p.duration || undefined }
      : undefined,
    views: p.views || undefined,
  }));

  const generatedAt = new Date().toISOString();
  const json = JSON.stringify(data, null, 2);
  const metaJson = JSON.stringify({ name: meta.name || undefined, avatar: meta.avatar || undefined }, null, 2);

  return `// Этот файл сгенерирован скриптом scripts/fetch-telegram.mjs — не редактируйте вручную.
// Источник: https://t.me/s/${CHANNEL}
// Обновлено: ${generatedAt}
// Для обновления: npm run tg:fetch (или просто npm run build)

import type { ChannelMeta, TelegramPost } from "../lib/telegram";

export const telegramSnapshotMeta: ChannelMeta = ${metaJson};

export const telegramSnapshot: TelegramPost[] = ${json};

/** Указатель для догрузки более старых постов в рантайме */
export const telegramSnapshotBefore = ${JSON.stringify(before)};
`;
}

/* ---------------- main ---------------- */

async function main() {
  log(`канал @${CHANNEL}, страниц: ${PAGES}`);

  const { posts, meta, before } = await fetchFeed(PAGES);
  if (posts.length === 0) {
    // Не роняем сборку: оставляем прежний снапшот, если он есть.
    if (existsSync(OUT_FILE)) {
      log("канал недоступен — оставлен прежний снапшот");
      return;
    }
    fail("не удалось получить ни одного поста, снапшота нет");
  }

  log(`постов: ${posts.length}, канал: ${meta.name || "без имени"}`);

  if (CHECK_ONLY) {
    const withMedia = posts.filter((p) => p.images.length || p.videoSrc).length;
    log(`--check: ${posts.length} постов, ${withMedia} с медиа — файл не перезаписан`);
    return;
  }

  mkdirSync(MEDIA_DIR, { recursive: true });
  for (const p of posts) p.localImages = [];

  await downloadMedia(posts, MEDIA_DIR);
  cleanupMedia(MEDIA_DIR, posts);

  writeFileSync(OUT_FILE, toModule({ posts, meta, before }), "utf8");
  const sizeMb = (Buffer.byteLength(readOut()) / 1048576).toFixed(2);
  log(`готово: ${path.relative(ROOT, OUT_FILE)} (${sizeMb} МБ, ${posts.length} постов)`);
}

function readOut() {
  return readFileSync(OUT_FILE);
}

main().catch((err) => {
  if (existsSync(OUT_FILE)) {
    log(`сбой (${err.message}) — оставлен прежний снапшот`);
    return;
  }
  fail(err.message);
});
