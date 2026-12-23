'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Lang } from '@/types'

const NAMES: Record<Lang, string> = { hu: 'Magyar', ro: 'Română', en: 'English' }
type Pairs = Record<string, { href: string }>

/** Leads to the same page in another language, or to the nearest one there is. */
export const LanguageSwitch: React.FC<{ lang: Lang; label: string; pairs: Partial<Record<Lang, Pairs>> }> = ({ lang, label, pairs }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <span aria-label={label} className="langs" role="group">
      {(Object.keys(NAMES) as Lang[]).map((l) =>
        l === lang ? (
          <span aria-current="true" key={l} lang={l}>
            <span aria-hidden="true">{l.toUpperCase()}</span>
            <span className="sr">{NAMES[l]}</span>
          </span>
        ) : (
          <a href={pairs[l]?.[path]?.href ?? (l === 'hu' ? '/' : `/${l}`)} hrefLang={l} key={l} lang={l}>
            <span aria-hidden="true">{l.toUpperCase()}</span>
            <span className="sr">{NAMES[l]}</span>
          </a>
        ),
      )}
    </span>
  )
}
