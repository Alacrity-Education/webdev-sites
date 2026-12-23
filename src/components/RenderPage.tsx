import Link from 'next/link'
import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getNav, getPage } from '@/data/site'
import { Hero } from './Hero'

/** A page under another one links back to it; pages of a small menu group link to each other. */
export const RenderPage: React.FC<{ page: Page }> = async ({ page }) => {
  const parent = page.slug.includes('/') ? await getPage(page.slug.replace(/\/[^/]*$/, '')) : undefined
  const href = `/${page.slug}`
  const group = (await getNav()).items.find(
    (i) => (i.children as MenuLink[] | undefined)?.every((c) => c.href) && (i.children as MenuLink[]).some((c) => c.href === href),
  )
  const siblings = (group?.children ?? []) as MenuLink[]
  return (
    <>
      <Hero
        above={
          parent && (
            <p className="back">
              <Link href={`/${parent.slug}`}>
                <span aria-hidden="true">← </span>
                {parent.title}
              </Link>
            </p>
          )
        }
        below={
          siblings.length > 1 &&
          siblings.length < 5 && (
            <nav aria-label={group!.label} className="group-nav">
              <ul>
                {siblings.map((l) => (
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
        hero={page.hero}
      />
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
