import { defineConfig } from "astro/config";

export default defineConfig({
  compressHTML: true,
  markdown: {
    shikiConfig: {
      themes: {
        light: "catppuccin-latte",
        dark: "catppuccin-mocha",
      },
    },
  },
  site: process.env.PUBLIC_SITE_ADDRESS || "http://localhost:4321",
  trailingSlash: "ignore",
});
