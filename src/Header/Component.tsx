import Link from 'next/link'
import React from 'react'

import { getNav } from '@/bjbraila/data'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

/** Marks every link that leaves the site, so the content file does not have to.
 *  Passing through JSON drops undefined keys: SiteMenu tells a group by `children`. */
const mark = (items: MenuItem[]): MenuItem[] =>
  JSON.parse(JSON.stringify(items), (_, v) =>
    typeof v?.href === 'string' && /^https?:/.test(v.href) ? { ...v, external: true } : v,
  )

export async function Header() {
  const { items, cta } = await getNav()
  return (
    <header className="site-header">
      <div className="header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={1245} src="/sigla.svg" width={745} />
          <span>
            Biblioteca Județeană
            <strong>„Panait Istrati”</strong>
            Brăila
          </span>
        </Link>
        <SiteMenu cta={{ ...cta, external: true }} items={mark(items as MenuItem[])} />
      </div>
    </header>
  )
}
