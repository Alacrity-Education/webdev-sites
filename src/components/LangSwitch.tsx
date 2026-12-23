'use client'
import { usePathname } from 'next/navigation'

import { LANG_NAME, LANGS, path, PATHS, type Lang, type Page } from '@/lib/i18n'

/** Leads to the same page in the other languages. */
export function LangSwitch({ lang, label, full }: { lang: Lang; label: string; full?: boolean }) {
  const here = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const page = (Object.entries(PATHS[lang]) as [Page, string][]).find(([, p]) => p === here)?.[0] ?? 'home'
  return (
    <ul className="langs" aria-label={label}>
      {LANGS.map((l) => (
        <li key={l}>
          <a href={path(l, page)} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined} aria-label={full ? undefined : LANG_NAME[l]}>
            {full ? LANG_NAME[l] : l.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  )
}
