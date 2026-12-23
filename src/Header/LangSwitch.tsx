'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Lang } from '@/types'
import { pairOf } from '@/utilities/languages'

/** Leads to the same page in the other language. */
export const LangSwitch: React.FC<{ lang: Lang }> = ({ lang }) => {
  const pair = pairOf((usePathname() ?? '/').replace(/\/$/, '') || '/')
  const other = lang === 'en' ? 'ro' : 'en'
  return (
    <a className="lang" href={pair[other]} hrefLang={other} lang={other}>
      {other === 'en' ? 'English' : 'Română'}
    </a>
  )
}
