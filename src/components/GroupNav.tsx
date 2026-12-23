import Link from 'next/link'
import React from 'react'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'

/** The other pages of the same menu group, in a row under the title. */
export const GroupNav: React.FC<{ items: MenuItem[]; slug: string }> = ({ items, slug }) => {
  const href = `/${slug}`
  const group = items.find((i) => (i.children as MenuLink[] | undefined)?.some((c) => c.href === href))
  if (!group) return null
  return (
    <nav aria-label={group.label} className="group-nav">
      <ul>
        {(group.children as MenuLink[]).map((l) => (
          <li key={l.href}>
            <Link aria-current={l.href === href ? 'page' : undefined} href={l.href}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
