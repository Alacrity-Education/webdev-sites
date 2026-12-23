'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Leads to the same page in the other language. */
export const LangSwitch: React.FC<{
  pairs: Record<string, string>
  fallback: string
  hrefLang: string
  label: string
  short: string
}> = ({ pairs, fallback, hrefLang, label, short }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  return (
    <a className="lang" href={pairs[path] ?? fallback} hrefLang={hrefLang} lang={hrefLang}>
      <span aria-hidden="true">{short}</span>
      <span className="sr">{label}</span>
    </a>
  )
}
