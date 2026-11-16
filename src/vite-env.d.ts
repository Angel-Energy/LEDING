/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Базовый URL Cloudflare Worker-прокси для Telegram.
   *  Если пустой — используется dev-прокси Vite (только в dev-режиме),
   *  а при недоступности — встроенный снапшот постов.
   *  Пример: "https://my-site-123.workers.dev" */
  readonly VITE_TG_PROXY_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
