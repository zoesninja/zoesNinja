# Zoe's Ninja · 難言之隱

Source of [zoes.ninja](https://zoes.ninja), a book in English and Chinese.
It is a static site built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # local site with live reload
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/ locally
```

| What | Where |
| --- | --- |
| Chapters (`NNen.md`, `NNzh.md`) and their images | `src/content/chapters` |
| Interface text and page descriptions | `src/intl` |
| Styles and fonts | `src/css` |
| Page templates | `src/pages`, `src/layouts`, `src/components` |
| Files served as they are, redirects, headers | `static` |

A chapter's address is its `slug`. Don't change it once published. Both
languages of a chapter must share the same ending, because the language switch
and the `hreflang` links rely on it.

After editing `src/lib/link-images.js`, build once with `npx astro build --force`
to clear cached chapters.

## Hosting

Any static host works: build with `npm run build` and publish `dist`, on Node
22.12 or later. `netlify.toml` covers Netlify; Cloudflare Pages needs only those
two settings.
