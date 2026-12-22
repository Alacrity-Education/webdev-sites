'use client'

import { usePathname } from 'next/navigation'

import { BASE, LANGS, T, type Lang } from '@/lib/i18n'
import type { Loc } from '@/lib/types'

/**
 * Leads to the same page in another language. A page that has no such version leads to that
 * language's home page, is shown lighter and says so in its label.
 */
export const LangSwitch = ({ lang, pairs }: { lang: Lang; pairs: Loc<string>[] }) => {
  const path = (usePathname() ?? '/').replace(/(.)\/$/, '$1')
  const pair = pairs.find((p) => p[lang] === path)
  return (
    <nav className="langs" aria-label={T[lang].langs}>
      <ul>
        {LANGS.map((l) => {
          if (l === lang) return <li key={l}><span aria-current="true"><span aria-hidden="true">{T[l].code}</span><span className="sr">{T[l].own}</span></span></li>
          const same = pair?.[l]
          const label = same ? T[l].switchTo : T[l].switchHome
          return (
            <li key={l}>
              <a href={same ?? (BASE[l] || '/')} hrefLang={l} lang={l} title={label} data-missing={pair && !same ? true : undefined}>
                <span aria-hidden="true">{T[l].code}</span>
                <span className="sr">{T[l].own}. {label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
