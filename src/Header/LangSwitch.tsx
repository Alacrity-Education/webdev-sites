'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Leads to the same page in the other language. */
export const LangSwitch: React.FC<{ pairs: Record<string, string>; short: string; name: string; lang: string }> = ({ pairs, short, name, lang }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <a className="lang" href={pairs[path] ?? (lang === 'de' ? '/de' : '/')} hrefLang={lang} lang={lang}>
      {short}
      <span className="sr">: {name}</span>
    </a>
  )
}
