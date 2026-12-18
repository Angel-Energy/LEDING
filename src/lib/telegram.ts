/**
 * Telegram-лента канала.
 *
 * Источники в порядке надёжности:
 *   1. telegramSnapshot.ts — реальные посты, встроенные в сборку скриптом
 *      scripts/fetch-telegram.mjs (обновляется автоматически при `npm run build`);
 *   2. live-загрузка через Cloudflare Worker / dev-прокси Vite — если настроено;
 *   3. telegramFallback.ts — только если снапшот пуст.
 *
 * П.1 работает у любого посетителя без прокси и без CORS-проблем:
 * медиа лежат в public/tg/ как обычные локальные файлы.
 */

import { getProxyBaseUrl } from "./proxyConfig";
import { telegramSnapshot, telegramSnapshotBefore, telegramSnapshotMeta } from "../data/telegramSnapshot";
import { telegramFallbackPosts } from "../data/telegramFallback";
import { asset } from "../utils/asset";

export interface TelegramVideo {
  src: string;
  poster?: string;
  duration?: string;
}

export interface TelegramPost {
  id: string;
  text: string;
  date: string;
  link: string;
  images: string[];
  video?: TelegramVideo;
  views?: string;
}

export interface ChannelMeta {
  name?: string;
  avatar?: string;
}

export interface FeedPage {
  posts: TelegramPost[];
  before: string;
  meta: ChannelMeta;
}

export const CHANNEL = "kohair777";
const TG_PREVIEW = `https://t.me/s/${CHANNEL}`;
const FETCH_TIMEOUT = 10000;
const PAGE_SIZE = 20;

/** Локальные пути из public/ (например `/tg/...`) → с учётом base сайта. */
function withBasePost(post: TelegramPost): TelegramPost {
  return {
    ...post,
    images: post.images.map(asset),
    video: post.video
      ? {
          ...post.video,
          src: asset(post.video.src),
          poster: post.video.poster ? asset(post.video.poster) : undefined,
        }
      : undefined,
  };
}

/** Базовая лента — то, что видно всегда, даже без сети */
export const snapshotFeed: FeedPage = {
  posts: (telegramSnapshot.length > 0 ? telegramSnapshot : telegramFallbackPosts).map(withBasePost),
  before: telegramSnapshotBefore,
  meta: {
    ...telegramSnapshotMeta,
    avatar: telegramSnapshotMeta.avatar ? asset(telegramSnapshotMeta.avatar) : undefined,
  },
};

/* ---------- источники-обёртки ---------- */

type Wrapper = (url: string) => string;

function buildSources(): Wrapper[] {
  const sources: Wrapper[] = [];

  const proxy = getProxyBaseUrl();
  if (proxy) sources.push((url) => `${proxy}/fetch?url=${encodeURIComponent(url)}`);

  // Прокси dev-сервера Vite — работает только в режиме разработки
  if (import.meta.env.DEV) {
    sources.push((url) => "/tg-proxy" + url.slice("https://t.me".length));
  }

  return sources;
}

async function fetchWithTimeout(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT);
  try {
    const res = await fetch(url, { cache: "no-store", signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- разбор HTML ---------- */

function readText(node: Element): string {
  const all = node.querySelectorAll(".js-message_text");
  const el = all.length ? all[all.length - 1] : node.querySelector(".tgme_widget_message_text");
  if (!el) return "";

  const clone = el.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
  clone.querySelectorAll(".copyonly, .tgme_widget_message_reactions").forEach((n) => n.remove());

  return (clone.textContent || "")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function bgUrl(style = ""): string {
  const match = style.match(/background-image:\s*url\(['"]?(https:[^'")]+)['"]?\)/);
  return match?.[1] || "";
}

function extractImages(node: Element): string[] {
  const urls: string[] = [];
  node.querySelectorAll(".tgme_widget_message_photo_wrap").forEach((wrap) => {
    const url = bgUrl(wrap.getAttribute("style") || "");
    if (url && !urls.includes(url)) urls.push(url);
  });
  return urls;
}

function extractVideo(node: Element): TelegramVideo | undefined {
  const video = node.querySelector<HTMLVideoElement>("video");
  const src = video?.getAttribute("src") || video?.querySelector("source")?.getAttribute("src") || "";
  if (!src) return undefined;

  const poster =
    bgUrl(node.querySelector(".tgme_widget_message_video")?.getAttribute("style") || "") ||
    video?.getAttribute("poster") ||
    "";
  const duration = node.querySelector(".tgme_widget_message_video_duration")?.textContent?.trim() || "";

  return { src, poster: poster || undefined, duration: duration || undefined };
}

export function parseTelegramHtml(html: string): FeedPage {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const byId = new Map<string, TelegramPost>();

  doc.querySelectorAll<HTMLElement>("[data-post]").forEach((node) => {
    const match = (node.getAttribute("data-post") || "").match(/^[^/]+\/(\d+)$/);
    if (!match) return;
    const postId = match[1];

    const text = readText(node);
    const images = extractImages(node);
    const video = extractVideo(node);
    // Посты с медиа, которые веб-превью Telegram не рендерит (сторис,
    // видео-сообщения и т.п.): показываем карточку-заглушку со ссылкой.
    const notSupported =
      node.classList.contains("text_not_supported_wrap") ||
      !!node.querySelector(".message_media_not_supported");
    if (!text && images.length === 0 && !video && !notSupported) return;

    const existing = byId.get(postId);
    if (existing) {
      images.forEach((img) => {
        if (!existing.images.includes(img)) existing.images.push(img);
      });
      if (!existing.video && video) existing.video = video;
      return;
    }

    byId.set(postId, {
      id: `tg-${postId}`,
      text: text || (notSupported ? "Публикация доступна только в Telegram" : ""),
      date: node.querySelector("time[datetime]")?.getAttribute("datetime") || "",
      link: `https://t.me/${CHANNEL}/${postId}`,
      images,
      video,
      views: node.querySelector(".tgme_widget_message_views")?.textContent?.trim() || undefined,
    });
  });

  // DOM страницы идёт от старых к новым — разворачиваем: свежие сверху,
  // чтобы порядок совпадал со снапшотом из fetch-telegram.mjs.
  return {
    posts: [...byId.values()]
      .sort((a, b) => Date.parse(b.date || "") - Date.parse(a.date || "") || 0)
      .slice(0, PAGE_SIZE),
    before: doc.querySelector("[data-before]")?.getAttribute("data-before") || "",
    meta: {
      name: doc.querySelector(".tgme_widget_message_owner_name span")?.textContent?.trim() || undefined,
      avatar: doc.querySelector<HTMLImageElement>(".tgme_widget_message_user_photo img")?.src || undefined,
    },
  };
}

/* ---------- публичный API ---------- */

export interface LoadResult {
  page: FeedPage;
  live: boolean;
}

/** Есть ли вообще канал, через который можно попробовать live-обновление */
export function hasLiveSource(): boolean {
  return buildSources().length > 0;
}

/**
 * Пробует получить свежую страницу. При неудаче возвращает snapshotFeed —
 * то есть посетитель всё равно видит реальные посты, встроенные в сборку.
 */
export async function loadFeedPage(before?: string): Promise<LoadResult> {
  const sources = buildSources();
  const url = before ? `${TG_PREVIEW}?before=${before}` : TG_PREVIEW;

  for (const wrap of sources) {
    try {
      const page = parseTelegramHtml(await fetchWithTimeout(wrap(url)));
      if (page.posts.length > 0) {
        return {
          page: {
            ...page,
            posts: page.posts.map(withBasePost),
            meta: {
              ...page.meta,
              avatar: page.meta.avatar ? asset(page.meta.avatar) : undefined,
            },
          },
          live: true,
        };
      }
    } catch {
      /* следующий источник */
    }
  }

  return { page: snapshotFeed, live: false };
}

/** Догрузка архива: live-страница, поверх неё — snapshot */
export async function loadOlderPosts(before: string, knownIds: Set<string>): Promise<LoadResult> {
  const result = await loadFeedPage(before);
  const fresh = result.page.posts.filter((p) => !knownIds.has(p.id));
  return { page: { ...result.page, posts: fresh, before: result.page.before }, live: result.live };
}

/* ---------- кэш ---------- */

export const CACHE_TTL = 5 * 60 * 1000;

interface CacheShape {
  posts: TelegramPost[];
  before: string;
  meta: ChannelMeta;
  live: boolean;
  ts: number;
}

const KEY = `tg-feed-${CHANNEL}`;

export function readCache(): CacheShape | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as CacheShape;
    if (!data?.ts || Date.now() - data.ts > CACHE_TTL) return null;
    return Array.isArray(data.posts) && data.posts.length ? data : null;
  } catch {
    return null;
  }
}

export function writeCache(data: Omit<CacheShape, "ts">): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...data, ts: Date.now() }));
  } catch {
    /* приватный режим */
  }
}
