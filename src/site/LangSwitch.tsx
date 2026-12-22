'use client'
import { usePathname } from 'next/navigation'
import { href, LANGS, PAGES, type Lang, type PageKey } from './i18n'

const NAMES: Record<Lang, string> = { ro: 'Română', en: 'English', hu: 'Magyar' }

/** Leads to the same page in each language. */
export const LangSwitch = ({ lang, label }: { lang: Lang; label: string }) => {
  const parts = (usePathname() ?? '/').split('/').filter(Boolean)
  if (lang !== 'ro') parts.shift()
  const page = (Object.keys(PAGES) as PageKey[]).find((k) => PAGES[k][lang] === (parts[0] ?? '')) ?? 'home'
  return (
    <ul className="langs" aria-label={label}>
      {LANGS.map((l) => (
        <li key={l}>
          <a href={href(l, page, page === 'home' ? undefined : parts[1])} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined} title={NAMES[l]}>
            <span aria-hidden="true">{l.toUpperCase()}</span>
            <span className="sr">{NAMES[l]}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
