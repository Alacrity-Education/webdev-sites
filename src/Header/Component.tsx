import Link from 'next/link'
import React from 'react'

import { getNav } from '@/bjdb/data'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

/** Marks every link that leaves the site, so the content file does not have to. */
const mark = <T extends { href?: string; children?: unknown[] }>(item: T): MenuItem =>
  ({
    ...item,
    external: /^https?:/.test(item.href ?? ''),
    children: item.children?.map((c) => mark(c as T)),
  }) as unknown as MenuItem

/** `children` must stay undefined on plain links: SiteMenu tells groups by the key. */
const tidy = (item: MenuItem): MenuItem => JSON.parse(JSON.stringify(item))

export async function Header() {
  const { items, cta } = await getNav()
  return (
    <header className="site-header">
      <div className="header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={245} src="/logo.webp" width={175} />
          <span>
            Biblioteca Județeană
            <br />
            „Ion Heliade Rădulescu”
            <br />
            Dâmbovița
          </span>
        </Link>
        <SiteMenu cta={{ ...cta, external: true }} items={items.map((i) => tidy(mark(i)))} />
      </div>
    </header>
  )
}
