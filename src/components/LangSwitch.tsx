'use client'
import { usePathname } from 'next/navigation'

import { ROUTES, type LangId } from '@/site/addresses'

const NAMES: Record<LangId, string> = { ro: 'Română', en: 'English', de: 'Deutsch' }

/** Leads to the same page in the other languages. */
export function LangSwitch({ l, label, long }: { l: LangId; label: string; long?: boolean }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const page = Object.values(ROUTES).find((r) => Object.values(r).includes(path)) ?? ROUTES.home
  return (
    <ul className="langs" aria-label={label}>
      {(Object.keys(NAMES) as LangId[]).map((x) => (
        <li key={x}>
          <a href={page[x]} lang={x} hrefLang={x} aria-current={x === l ? 'true' : undefined} aria-label={long ? undefined : NAMES[x]}>
            {long ? NAMES[x] : x.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  )
}
