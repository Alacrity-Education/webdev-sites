import Link from 'next/link'
import React from 'react'

import { getNav } from '@/site/data'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

/** Marks every link that leaves the site, so the content file does not have to.
 *  Passing through JSON drops undefined keys: SiteMenu tells a group by `children`. */
const mark = (items: MenuItem[]): MenuItem[] =>
  JSON.parse(JSON.stringify(items), (_, v) =>
    typeof v?.href === 'string' && /^https?:/.test(v.href) ? { ...v, external: true } : v,
  )

export async function Header() {
  const { items } = await getNav()
  return (
    <header className="site-header">
      <div className="header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={250} src="/sigla.webp" width={236} />
          <span>
            Biblioteca Județeană
            <strong>„V.A. Urechia”</strong>
            Galați
          </span>
        </Link>
        <SiteMenu items={mark(items as MenuItem[])} />
      </div>
    </header>
  )
}
