'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Lang } from '@/types'

/** RO | EN, each leading to the same page in the other language. `pairs` maps every address to its counterpart. */
export const LangSwitch: React.FC<{ lang: Lang; pairs: Record<string, string> }> = ({ lang, pairs }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const here = lang === 'ro' ? 'RO' : 'EN'
  const there = lang === 'ro' ? 'en' : 'ro'
  const link = (
    <a href={pairs[path] ?? (there === 'en' ? '/en' : '/')} hrefLang={there} lang={there}>
      <span aria-hidden="true">{there.toUpperCase()}</span>
      <span className="sm-hidden">{there === 'en' ? 'English' : 'Română'}</span>
    </a>
  )
  const current = <span aria-hidden="true" className="lang-here">{here}</span>
  return <span className="lang">{lang === 'ro' ? <>{current}{link}</> : <>{link}{current}</>}</span>
}
