import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getCategories, getGlobal, hrefOf } from '@/data/site'
import type { Category, Contact } from '@/types'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

type RawItem = { label: string; href?: string; /** First link of the panel, then the categories of this group. */ all?: MenuLink; group?: Category['group'] }
export type Nav = { items: MenuItem[]; cta: MenuLink }

/** content/globals/header.json, with the catalogue's categories filled in. */
export const getNav = async (): Promise<Nav> => {
  const { items, cta } = await getGlobal<{ items: RawItem[]; cta: MenuLink }>('header')
  return {
    cta,
    items: await Promise.all(
      items.map(async ({ all, group, ...item }) =>
        all && group ? { ...item, children: [all, ...(await getCategories(group)).map((c) => ({ label: c.title, href: hrefOf(c) }))] } : item,
      ),
    ),
  }
}

export async function Header() {
  const [{ items, cta }, c] = await Promise.all([getNav(), getGlobal<Contact>('contact')])
  const phone = c.phones[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo alt="Oțel Hidraulic Marghita, pagina de început" />
        </Link>
        {/* Narrow screens only: wide ones show the number in the bar. */}
        <a aria-label={`Sunați la ${phone.label}`} className="call" href={phone.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu
          cta={cta}
          extra={
            <a className="menu-phone" href={phone.href}>
              {phone.label}
            </a>
          }
          items={items}
        />
      </div>
    </header>
  )
}
