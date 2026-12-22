import Link from 'next/link'
import React from 'react'

import { getNav } from '@/site/data'
import { Rosette } from '@/site/ui'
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
  const { items } = await getNav()
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Rosette />
          <span>
            Ansamblul Artistic
            <strong>„Ciprian Porumbescu”</strong>
          </span>
        </Link>
        <SiteMenu items={items.map(mark)} />
      </div>
    </header>
  )
}
