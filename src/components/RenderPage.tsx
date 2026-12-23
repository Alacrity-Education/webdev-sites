import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import { Hero } from './Hero'
import { A } from './Md'

/** A page. Each service page keeps the list of all services beside it, as on the company's own site. */
export async function RenderPage({ page, home }: { page: Page; home?: boolean }) {
  const content = (
    <>
      <Hero hero={page.hero} home={home} />
      <RenderBlocks blocks={page.layout} />
    </>
  )
  const { items } = await getGlobal<Nav>('header')
  const here = `/${page.slug}`
  const group = items.find((i) => i.children && page.slug.startsWith('servicii/'))
  if (!group) return content
  const links = group.children!.flatMap((c) => ('children' in c ? c.children : [c]))
  return (
    <div className="wrap aside-page">
      <div className="aside-main">{content}</div>
      <nav aria-label="Toate serviciile" className="aside-nav">
        <h2>{group.label}</h2>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <A current={l.href === here} href={l.href}>
                {l.label}
              </A>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
