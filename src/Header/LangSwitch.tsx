'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import { type Lang, T } from '@/i18n'

/** Leads to the same page in the other language. */
export const LangSwitch: React.FC<{ lang: Lang; pairs: Record<string, string> }> = ({ lang, pairs }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const other = pairs[path] ?? (lang === 'ro' ? '/en' : '/')
  const own = pairs[path] ? path : lang === 'ro' ? '/' : '/en'
  return (
    <span aria-label={T[lang].langNav} className="langs" role="group">
      {(['ro', 'en'] as const).map((l) => (
        <a aria-current={l === lang ? 'true' : undefined} aria-label={l === 'ro' ? 'Română' : 'English'} href={l === lang ? own : other} hrefLang={l} key={l} lang={l}>
          {l.toUpperCase()}
        </a>
      ))}
    </span>
  )
}
