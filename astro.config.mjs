import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import rehypeExternalLinks from "rehype-external-links";

export default defineConfig({
  build: {
    assets: "__generated__",
    inlineStylesheets: "never",
  },
  compressHTML: true,
  markdown: {
    processor: unified({
      rehypePlugins: [[rehypeExternalLinks, { target: "_blank" }]],
    }),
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
