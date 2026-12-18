/**
 * Приводит пути к файлам из `public/` к базовому пути сайта.
 *
 * Нужно для деплоя на GitHub Pages, где сайт лежит в подпапке
 * `https://<user>.github.io/LEDING/`. Абсолютные пути вида `/images/...`
 * без базового пути вели бы в корень домена и ломали картинки.
 *
 * Внешние URL (http/https, data:, blob:) возвращаются как есть.
 * Повторный вызов для уже префиксованного пути безопасен (идемпотентность).
 */
const BASE = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

export function asset(path: string): string {
  if (!path) return path;
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(path)) return path;
  if (path.startsWith("data:") || path.startsWith("blob:")) return path;

  if (BASE && (path === BASE || path.startsWith(`${BASE}/`))) return path;

  return `${BASE}/${path.replace(/^\/+/, "")}`;
}