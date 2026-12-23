import Link from 'next/link'
import React from 'react'

import { nb } from '@/components/Place'
import { getClinic, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta?: MenuLink }

/** The phone of each address stands above the bar; the bar stays on screen while the page scrolls. */
export async function Header() {
  const [{ items, cta }, { locations, name, email }] = await Promise.all([getNav(), getClinic()])
  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="wrap">
          {locations.map((l) => (
            <a href={tel(l.contact.phone)} key={l.id}>
              <span>{l.name}</span> <strong>{nb(l.contact.phone)}</strong>
            </a>
          ))}
          <a className="top-mail" href={`mailto:${email}`}>
            {email}
          </a>
        </div>
      </div>
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <img alt={`${name}, prima pagină`} height="460" src="/sigla-healthy-vet.svg" width="1612" />
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
