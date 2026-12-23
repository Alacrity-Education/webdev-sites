import React from 'react'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup } from '@/Header/SiteMenu'
import { Section, type SectionProps } from './Section'

/** All products by group, read from the "Produse" menu, so the two lists cannot differ. */
export async function Index(section: SectionProps) {
  const { items } = await getGlobal<Nav>('header')
  const groups = items.flatMap((i) => i.children ?? []).filter((c): c is MenuGroup => 'children' in c)
  return (
    <Section {...section}>
      <div className="index">
        {groups.map((g) => (
          <div key={g.label}>
            <h3>{g.label}</h3>
            <ul>
              {g.children.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
