import Link from 'next/link'
import React from 'react'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'

/** Under the title of every crop page: the seven crops, in the order of the menu. */
export async function CropTabs({ slug }: { slug: string }) {
  const crops = (await getGlobal<Nav>('header')).items.find((i) => i.children)!.children as MenuLink[]
  const here = `/${slug}`
  if (!crops.some((c) => c.href === here)) return null
  return (
    <nav aria-label="Produse agricole" className="tabs">
      <ul className="wrap">
        {crops.map((c) => (
          <li key={c.label}>
            <Link aria-current={c.href === here ? 'page' : undefined} href={c.href}>
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
