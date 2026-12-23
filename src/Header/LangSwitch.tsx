'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import { type Lang, LANGS } from '@/i18n'

const NAMES: Record<Lang, string> = { ro: 'Română', en: 'English', de: 'Deutsch' }
const HOME: Record<Lang, string> = { ro: '/', en: '/en', de: '/de' }

/** Leads to the same page in the other languages. */
export const LangSwitch: React.FC<{ lang: Lang; label: string; translations: Record<string, Record<Lang, string>> }> = ({ lang, label, translations }) => {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const to = translations[path] ?? HOME
  return (
    <ul aria-label={label} className="langs">
      {LANGS.map((l) => (
        <li key={l}>
          <a aria-current={l === lang ? 'true' : undefined} href={to[l]} hrefLang={l} lang={l}>
            <span aria-hidden="true">{l.toUpperCase()}</span>
            <span className="sr">{NAMES[l]}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
