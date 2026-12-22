'use client'
import { hours } from '@content/contact'
import { openStatus } from '@/site/dates'
import type { Lang } from '@/site/routes'
import { useNow } from '@/site/useNow'

/** "Open now" for the service. Empty until the browser knows the time in Romania. */
export function Status({ lang }: { lang: Lang }) {
  const now = useNow()
  const s = now && openStatus(lang, now, hours)
  return (
    <span className="status" data-open={s?.open || undefined}>
      {s ? <><strong>{s.label}</strong>{s.detail && `, ${s.detail}`}</> : '\u00a0'}
    </span>
  )
}
