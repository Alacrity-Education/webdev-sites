export type LangId = 'ro' | 'en' | 'de'
export type PageKey = 'home' | 'about' | 'services' | 'contact'

/** Every address, so the language switch leads to the same page in the other language. */
export const ROUTES: Record<PageKey, Record<LangId, string>> = {
  home: { ro: '/', en: '/en', de: '/de' },
  about: { ro: '/despre-noi', en: '/en/about-us', de: '/de/uber-uns' },
  services: { ro: '/servicii', en: '/en/services', de: '/de/leistungen' },
  contact: { ro: '/contact', en: '/en/contact', de: '/de/kontakt' },
}
