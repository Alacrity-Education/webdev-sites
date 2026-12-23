'use client'

import { usePathname } from 'next/navigation'
import React from 'react'
import { href, keyOf, type Lang, LANG_NAMES, LANGS, UI } from '@/i18n'

/** Links to the same page in the other languages. */
export function LanguageSwitch({ lang }: { lang: Lang }) {
  const key = keyOf(usePathname() ?? '/')
  return (
    <ul aria-label={UI[lang].languages} className="langs">
      {LANGS.map((l) => (
        <li key={l}>
          <a aria-current={l === lang ? 'true' : undefined} aria-label={LANG_NAMES[l]} href={href(l, key)} hrefLang={l} lang={l}>
            {l.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  )
}
