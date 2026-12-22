'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Leads to the same page in the other language. `pairs` holds both directions. */
export const LangSwitch: React.FC<{ pairs: Record<string, string>; fallback: string; label: string; lang: string }> = ({ pairs, fallback, label, lang }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return (
    <a className="lang" href={pairs[path] ?? fallback} hrefLang={lang} lang={lang}>
      {label}
    </a>
  )
}
