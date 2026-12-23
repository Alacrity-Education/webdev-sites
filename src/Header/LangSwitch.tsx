'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Leads to the same page in the other language. A plain link: the languages have separate root layouts. */
export const LangSwitch: React.FC<{ pairs: Record<string, string>; home: string; label: string; short: string; hrefLang: string }> = ({
  pairs,
  home,
  label,
  short,
  hrefLang,
}) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  return (
    <a aria-label={label} className="lang" href={pairs[path] ?? home} hrefLang={hrefLang} lang={hrefLang} title={label}>
      {short}
    </a>
  )
}
