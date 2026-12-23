'use client'
import { usePathname } from 'next/navigation'

import { LANG_NAMES, LANGS, PATHS, type Lang, type PageKey } from '@/lib/routes'

/** Each link leads to the same page in that language, or to its home page. */
export const LangSwitch = ({ lang, label }: { lang: Lang; label: string }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const key = (Object.entries(PATHS[lang]).find(([, p]) => p === path)?.[0] ?? 'home') as PageKey
  return (
    <ul className="lang" aria-label={label}>
      {LANGS.map((to) => (
        <li key={to}>
          <a href={PATHS[to][key] ?? PATHS[to].home} hrefLang={to} lang={to} aria-label={LANG_NAMES[to]} aria-current={to === lang ? 'true' : undefined}>
            {to.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  )
}
