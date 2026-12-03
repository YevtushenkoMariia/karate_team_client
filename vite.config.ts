import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    // Утилітні тести бігають у node; DOM-тести просять happy-dom
    // докблоком @vitest-environment (так швидше стартує).
    environment: "node",
    // Воркери перевикористовуються між файлами — старт на мережевій
    // теці інакше коштує ~9 с на кожен тестовий файл.
    isolate: false,
    // Паралельний старт кількох воркерів на змонтованій теці не встигає
    // в жорсткий 60-секундний ліміт vitest, тому файли йдуть послідовно.
    fileParallelism: false,
    // Prebundle тестових залежностей: інакше Vite трансформує
    // testing-library і msw на кожному запуску (на цій машині це
    // займало ~90% часу старту).
    deps: {
      optimizer: {
        ssr: {
          enabled: true,
          include: [
            "@testing-library/react",
            "@testing-library/jest-dom",
            "@testing-library/user-event",
            "msw",
            "msw/node",
          ],
        },
      },
    },
    setupFiles: ["./src/test/setup.ts"],
    css: false,
    // У тестах axios ходить на той самий origin, що й документ:
    // інакше happy-dom робить CORS-preflight, якого MSW не чекає.
    env: {
      VITE_API_URL: "",
    },
  },
});
