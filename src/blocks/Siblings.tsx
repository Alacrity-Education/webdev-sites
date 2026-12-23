import React from 'react'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'

/** The other pages of the same menu group, from the menu itself. */
export async function Siblings({ group, slug }: { group: string; slug: string }) {
  const { items } = await getGlobal<Nav>('header')
  const links = (items.find((i) => i.label === group)?.children ?? []).flatMap((c: MenuLink | MenuGroup) => ('children' in c ? c.children : [c]))
  if (!links.length) throw new Error(`content/pages: no menu group "${group}"`)
  return (
    <nav aria-label={`Alte ${group.toLowerCase()}`} className="wrap siblings">
      <h2>Alte {group.toLowerCase()}</h2>
      <ul>
        {links.filter((l) => l.href !== `/${slug}`).map((l) => (
          <li key={l.href}>
            <A href={l.href}>{l.label}</A>
          </li>
        ))}
      </ul>
    </nav>
  )
}
