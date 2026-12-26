import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import { studioApi } from "./scripts/studio-api.mjs";

export default defineConfig({
  plugins: [studioApi()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
  server: {
    host: "0.0.0.0",
  },
});
