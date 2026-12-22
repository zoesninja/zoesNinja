import { defineConfig } from "astro/config"
import { unified } from "@astrojs/markdown-remark"
import { linkImages } from "./src/lib/link-images.js"

export default defineConfig({
  site: "https://zoes.ninja",
  // Emit en/chapters.html rather than en/chapters/index.html, so URLs keep
  // having no trailing slash. These are the addresses Google already knows.
  trailingSlash: "never",
  build: { format: "file" },
  publicDir: "./static",
  prefetch: { prefetchAll: true },
  image: { layout: "constrained" },
  markdown: {
    // Keep the author's punctuation exactly as written.
    processor: unified({ smartypants: false, rehypePlugins: [linkImages] }),
  },
})
