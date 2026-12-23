'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/types'

/** Leads to the same page in the other language. */
export const LanguageLink: React.FC<{ lang: Lang; pages: [string, string][] }> = ({ lang, pages }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const other = lang === 'ro' ? 'en' : 'ro'
  return (
    <a className="language" href={pages.find(([own]) => own === path)?.[1] ?? (other === 'en' ? '/en' : '/')} hrefLang={other} lang={other}>
      {other === 'en' ? 'English' : 'Română'}
    </a>
  )
}
