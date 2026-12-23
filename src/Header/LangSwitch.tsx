'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Lang } from '@/types'

/** Leads to the same page in the other language. */
export const LangSwitch: React.FC<{ lang: Lang; twins: Record<string, string> }> = ({ lang, twins }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const other = lang === 'ro' ? 'en' : 'ro'
  return (
    <a className="lang" href={twins[path] ?? (other === 'en' ? '/en' : '/')} hrefLang={other} lang={other}>
      {other === 'en' ? 'English' : 'Română'}
    </a>
  )
}
