import Link from 'next/link'
import React from 'react'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

/** Both shops with their phones on a thin line, then the bar with logo and menu, which stays on screen. */
export async function Header() {
  const [{ items }, { shops }] = await Promise.all([getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <>
      <div className="phone-line">
        <ul className="wrap">
          {shops.map((s) => (
            <li key={s.id}>
              <a href={s.phone.href}>
                <span>{s.address.replace(', Brașov', '')}</span> <strong>{s.phone.label}</strong>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <header className="site-header">
        <div className="wrap header-row">
          <Link className="brand" href="/">
            <Logo />
            <span className="sr">, prima pagină</span>
          </Link>
          <SiteMenu items={items} />
        </div>
      </header>
    </>
  )
}
