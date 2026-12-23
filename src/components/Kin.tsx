import Link from 'next/link'
import React from 'react'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/types'

/** The other pages of the same menu group, above the title, as on the company's own site. Wide screens only. */
export const Kin: React.FC<{ path: string; lang: Lang }> = async ({ path, lang }) => {
  const { items } = (await getGlobal<Record<Lang, Nav>>('header'))[lang]
  const group = items.find((i) => i.children?.some((c) => 'href' in c && c.href === path))
  if (!group) return null
  return (
    <nav aria-label={group.label} className="kin">
      <ul>
        {(group.children as MenuLink[]).map((c) => (
          <li key={c.href}>
            <Link aria-current={c.href === path ? 'page' : undefined} href={c.href}>
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
