import Link from 'next/link'
import React from 'react'

import { getNav } from '@/site/data'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

/** Marks every link that leaves the site, so the content file does not have to. */
const mark = <T extends { href?: string; children?: unknown[] }>(item: T): MenuItem =>
  ({
    ...item,
    external: /^https?:/.test(item.href ?? ''),
    children: item.children?.map((c) => mark(c as T)),
  }) as unknown as MenuItem

export async function Header() {
  const { items, cta } = await getNav()
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label="Biblioteca Județeană „Alexandru Odobescu” Călărași, pagina principală" className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={685} src="/logo.svg" width={600} />
          <span>
            Biblioteca Județeană
            <br />
            Călărași
          </span>
        </Link>
        <SiteMenu cta={{ ...cta, external: true }} items={items.map(mark)} />
      </div>
    </header>
  )
}
