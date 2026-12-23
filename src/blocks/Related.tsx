import React from 'react'
import type { Nav } from '@/Header/Component'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'

/** The other pages of a menu group, in the menu's order. */
export async function Related({ group, title, current }: { group: string; title: string; current: string }) {
  const { items } = await getGlobal<Nav>('header')
  const links = (items.find((i) => i.label === group)?.children ?? []) as Action[]
  return (
    <nav aria-label={title} className="band related">
      <div className="wrap stack">
        <h2>{title}</h2>
        <ul>
          {links
            .filter((l) => l.href !== current)
            .map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
        </ul>
      </div>
    </nav>
  )
}
