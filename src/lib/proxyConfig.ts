/**
 * Конфигурация обходного прокси (Cloudflare Worker).
 *
 * URL воркера задаётся:
 *  1. Переменной окружения сборки: VITE_TG_PROXY_URL (.env)
 *  2. Через localStorage ключ "tg-proxy-url" — для отладки без пересборки
 */

const STORAGE_KEY = "tg-proxy-url";

export function getProxyBaseUrl(): string {
  let base = readStorage(STORAGE_KEY) ?? "";
  if (!base) {
    base = (import.meta.env.VITE_TG_PROXY_URL as string | undefined) ?? "";
  }
  return base.replace(/\/+$/, "");
}

export function setProxyBaseUrl(url: string): void {
  try {
    const trimmed = url.trim().replace(/\/+$/, "");
    if (trimmed) localStorage.setItem(STORAGE_KEY, trimmed);
    else localStorage.removeItem(STORAGE_KEY);
  } catch { /* localStorage может быть недоступен */ }
}

function readStorage(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
