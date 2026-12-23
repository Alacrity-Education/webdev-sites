'use client'

import { usePathname } from 'next/navigation'

import { HOME, LANG_NAMES, LANGS, type Lang } from '@/lib/i18n'

/** Each link leads to the same page in that language, or to its home page. */
export const LangSwitch = ({ lang, label, pairs }: { lang: Lang; label: string; pairs: Record<Lang, string>[] }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const pair = pairs.find((p) => p[lang] === path)
  return (
    <ul className="lang" aria-label={label}>
      {LANGS.map((to) => (
        <li key={to}>
          <a href={pair?.[to] ?? HOME[to]} hrefLang={to} lang={to} aria-current={to === lang ? 'true' : undefined}>
            <span className="long">{LANG_NAMES[to]}</span>
            <span className="short" aria-hidden="true">{to.toUpperCase()}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
