import { getCollection } from "astro:content"
import en from "../intl/en.json"
import zh from "../intl/zh.json"

export const SITE_URL = "https://zoes.ninja"
export const SITE_TITLE = "Zoe's Ninja · 難言之隱"

export type Lang = "en" | "zh"
export const LANGS: Lang[] = ["en", "zh"]
export const messages = { en, zh }

/** Value of <html lang>; the Chinese text is written for Hong Kong readers. */
export const htmlLang = { en: "en", zh: "zh-HK" }
/** hreflang: any reader of Traditional Chinese, not only those in Hong Kong. */
export const hreflang = { en: "en", zh: "zh-Hant" }

export const langPaths = () => LANGS.map(lang => ({ params: { lang } }))

/** The same page in the given language: /en/chapters -> /zh/chapters */
export const inLang = (path: string, lang: Lang) =>
  path.replace(/^\/(en|zh)(?=\/|$)/, `/${lang}`)

export const absolute = (path: string) => new URL(path, SITE_URL).href

export async function getChapters(lang: Lang) {
  const chapters = await getCollection("chapters", c => c.data.lang === lang)
  return chapters.sort((a, b) => (a.data.title < b.data.title ? -1 : 1))
}

export const book = (lang: Lang) => ({
  "@type": "Book",
  "@id": absolute(`/${lang}#book`),
  name: messages[lang]["header-title"],
  url: absolute(`/${lang}`),
  inLanguage: htmlLang[lang],
  description: messages[lang]["seo-home-description"],
  image: absolute("/og_image.jpg"),
  author: { "@type": "Person", name: "Zoe" },
})
