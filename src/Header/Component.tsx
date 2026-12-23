import Link from 'next/link'
import React from 'react'

import { getClinic, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta?: MenuLink }

export async function Header() {
  const [{ items, cta }, { contact, name, kind }] = await Promise.all([getNav(), getClinic()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height="46" src="/emblema.svg" width="44" />
          <span className="brand-text">
            <span>{kind}</span> <strong>{name}</strong>
          </span>
        </Link>
        <a className="header-phone" href={tel(contact.phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path
              d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.250 11.400 11.400 0 0 0 3.600.570 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.200 2.450.570 3.570a1 1 0 0 1-.250 1.020z"
              fill="currentColor"
            />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Sunați </span>
            {contact.phone}
          </span>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
