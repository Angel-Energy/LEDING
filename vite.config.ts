import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    proxy: {
      // Обход CORS для Telegram-ленты в режиме разработки:
      // запрос идёт через Node-сервер Vite, который ходит на t.me напрямую.
      // В продакшене этот путь недоступен — там используется Cloudflare Worker.
      "/tg-proxy": {
        target: "https://t.me",
        changeOrigin: true,
        secure: true,
        rewrite: (p) => p.replace(/^\/tg-proxy/, ""),
      },
    },
  },
});
