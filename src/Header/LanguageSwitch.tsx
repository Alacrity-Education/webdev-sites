'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Leads to the same page in the other language; `pairs` maps every address. */
export const LanguageSwitch: React.FC<{ pairs: Record<string, string>; other: 'ro' | 'en' }> = ({ pairs, other }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <a className="lang" href={pairs[path] ?? (other === 'en' ? '/en' : '/')} hrefLang={other} lang={other}>
      {other === 'en' ? 'English' : 'Română'}
    </a>
  )
}
