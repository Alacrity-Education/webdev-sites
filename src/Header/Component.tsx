import Link from 'next/link'
import React from 'react'

import { Phone } from '@/components/Phone'
import { getCompany, getMenu } from '@/data/site'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const [items, { contact, kind, name }] = await Promise.all([getMenu(), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* The name stands beside the mark as text, so the mark itself needs no description. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height="104" src="/logo.svg" width="104" />
          <span>
            <strong>{name}</strong>
            <small>{kind}</small>
          </span>
        </Link>
        <SiteMenu items={items} />
        <Phone className="btn header-phone" icon number={contact.phone} verb="hidden" />
      </div>
    </header>
  )
}
