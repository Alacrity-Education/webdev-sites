'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Lang } from '@/types'
import { useRequest } from './request'
import { T } from './strings'

/** At the bottom of the screen while a request holds something. The contact page shows the request itself. */
export const RequestBar: React.FC<{ lang: Lang }> = ({ lang }) => {
  const n = useRequest().length
  const path = usePathname()
  const t = T[lang]
  if (!n || path === t.contact) return null
  return (
    <aside aria-label={t.barLabel} className="request-bar">
      <p>{t.bar(n).replace(/^./, (c) => c.toUpperCase())}</p>
      <Link className="btn" href={`${t.contact}#cerere`}>
        {t.view}
      </Link>
    </aside>
  )
}
