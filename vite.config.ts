import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import { config } from "./src/data/gameConfig";
export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    VitePWA({
      registerType: "prompt",
      manifest: {
        name: config.title,
        short_name: config.player,
        lang: "id",
        display: "standalone",
        start_url: "/",
        scope: "/",
        theme_color: "#cdebff",
        background_color: "#cdebff",
        icons: [192, 512, 640].map((n) => ({
          src: "/icons/" + n + ".png",
          sizes: n + "x" + n,
          type: "image/png",
          purpose: n === 640 ? "maskable" : "any",
        })),
      },
      workbox: {
        globPatterns: [
          "**/*.{js,css,html,webmanifest,woff,woff2,webp,png,svg,wav,mp3}",
        ],
        navigateFallback: "/index.html",
      },
    }),
  ],
});
