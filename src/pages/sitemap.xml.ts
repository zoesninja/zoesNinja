import { LANGS, absolute, getChapters, hreflang, inLang } from "../lib/site"

// No <lastmod>: the build date is not when the text changed, and Google
// ignores the field on sites where it proves unreliable.
export async function GET() {
  const chapters = (await Promise.all(LANGS.map(getChapters))).flat()
  const paths = [
    ...LANGS.map(l => `/${l}`),
    ...LANGS.map(l => `/${l}/chapters`),
    ...chapters.map(c => c.data.slug),
  ]
  const alternates = (path: string) =>
    [
      ...LANGS.map(l => [hreflang[l], inLang(path, l)]),
      ["x-default", inLang(path, "en")],
    ]
      .map(
        ([code, href]) =>
          `<xhtml:link rel="alternate" hreflang="${code}" href="${absolute(href)}"/>`,
      )
      .join("")
  const urls = paths.map(
    p => `<url><loc>${absolute(p)}</loc>${alternates(p)}</url>`,
  )
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  )
}
