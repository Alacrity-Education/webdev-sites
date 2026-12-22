'use client'

import { usePathname } from 'next/navigation'

import { LANGS, home, type Lang } from '@/lib/i18n'

const NAMES = { hu: 'Magyar', ro: 'Română', en: 'English' }

/** Leads to the same page in the other languages, or to their home pages. */
export const LangSwitch = ({ lang, label, pairs }: { lang: Lang; label: string; pairs: Record<Lang, string>[] }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const pair = pairs.find((p) => p[lang] === path)
  return (
    <ul className="langs" aria-label={label}>
      {LANGS.map((to) => (
        <li key={to}>
          <a href={pair?.[to] ?? home(to)} hrefLang={to} lang={to} aria-label={NAMES[to]} title={NAMES[to]} aria-current={to === lang ? 'true' : undefined}>
            {to.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  )
}
