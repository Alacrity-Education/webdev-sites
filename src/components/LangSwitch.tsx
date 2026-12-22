'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import { LANGS, translate, type Lang } from '@/lib/i18n'

const NAMES: Record<Lang, string> = { ro: 'Română', en: 'English', de: 'Deutsch' }

/** The same page in the site's three languages. */
export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const path = usePathname() ?? '/'
  return (
    <ul aria-label={label} className="langs">
      {LANGS.map((l) => (
        <li key={l}>
          <a aria-current={l === lang ? 'true' : undefined} aria-label={NAMES[l]} href={translate(path, l)} hrefLang={l} lang={l}>
            {l.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  )
}
