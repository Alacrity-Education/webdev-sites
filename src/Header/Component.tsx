import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal, getMachines } from '@/data/site'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink; phone: MenuLink }

export async function Header() {
  const [{ items, cta, phone }, machines] = await Promise.all([getGlobal<Nav>('header'), getMachines()])
  // Machine pages have no menu link of their own: they mark the items they are offered under.
  const marked = items.map((item) => {
    const own = [item.href, ...(item.children ?? []).map((c) => ('href' in c ? c.href : undefined))]
    return { ...item, pages: machines.filter((m) => m.where.some((w) => own.includes(`/pentru-${w}`))).map((m) => `/espresoare/${m.slug}`) }
  })
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label="Coffee Expert, prima pagină" className="brand" href="/">
          <Logo />
        </Link>
        <a aria-label={`Sunați la ${phone.label}`} className="call" href={phone.href}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
          <span>{phone.label}</span>
        </a>
        <SiteMenu cta={cta} items={marked} />
      </div>
    </header>
  )
}
