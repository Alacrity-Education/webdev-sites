'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import type { Action, Unit } from '@/types'
import { tel } from '@/utilities/site'
import { moment } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'
import { SiteMenu, type MenuItem } from './SiteMenu'

type Strings = React.ComponentProps<typeof SiteMenu>['strings']

/** The menu without the links whose time has passed (`until` in content/globals/header.json). */
export const Nav: React.FC<{ items: MenuItem[]; cta: Action; strings: Strings; built: string }> = ({ items, cta, strings, built }) => {
  const now = useNow()
  const at = now ? moment(now) : built
  const current = items.map((i) => ({ ...i, children: i.children?.filter((c) => !('until' in c) || at < String(c.until)) }))
  return <SiteMenu cta={cta} items={current} strings={strings} />
}

/** The number of the business whose pages are open; elsewhere the first one. */
export const HeaderPhone: React.FC<{ units: Unit[]; call: string }> = ({ units, call }) => {
  const path = usePathname() ?? '/'
  const unit = units.find((u) => path === u.href || path.startsWith(`${u.href}/`)) ?? units[0]!
  const { number } = unit.phones[0]!
  return (
    <a className="header-phone" href={tel(number)}>
      <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
        <path
          d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
          fill="currentColor"
        />
      </svg>
      <span className="sr">{call} </span>
      <span className="header-phone-number">
        <small>{unit.about}</small> {number}
      </span>
    </a>
  )
}
