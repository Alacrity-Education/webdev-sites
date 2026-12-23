'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Lang } from '@/types'

/** Link to the same page in the other language. `pairs` maps every address to its translation. */
export const LangSwitch: React.FC<{ lang: Lang; pairs: Record<string, string> }> = ({ lang, pairs }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const other = lang === 'ro' ? 'en' : 'ro'
  return (
    <a className="lang" href={pairs[path] ?? (other === 'en' ? '/en' : '/')} hrefLang={other} lang={other}>
      <span aria-hidden="true">{other.toUpperCase()}</span>
      <span className="sr">{other === 'en' ? 'English' : 'Română'}</span>
    </a>
  )
}
