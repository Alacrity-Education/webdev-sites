'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import { counterpart, type Lang, LANGS, UI } from '@/i18n'

/** Leads to the same page in the other language. Plain <a>: each language has its own <html>. */
export const LangSwitch: React.FC<{ lang: Lang }> = ({ lang }) => {
  const path = usePathname() ?? '/'
  return (
    <ul aria-label={UI[lang].languages} className="langs">
      {LANGS.map((l) => (
        <li key={l}>
          <a aria-current={l === lang ? 'true' : undefined} href={l === lang ? path : counterpart(path, l)} hrefLang={l} lang={l}>
            <span aria-hidden="true">{l.toUpperCase()}</span>
            <span className="sr">{UI[l].name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
