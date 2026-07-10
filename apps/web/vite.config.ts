import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Honour a PORT override (e.g. from the preview harness) so the dev server
    // can avoid colliding with another instance already on the default 5173.
    port: Number(process.env.PORT) || 5173,
    // Listen on all interfaces so phones and other devices on the same
    // Wi-Fi can open the site via this machine's LAN IP.
    host: true,
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    include: ["src/tests/unit/**/*.test.ts"],
  },
});
