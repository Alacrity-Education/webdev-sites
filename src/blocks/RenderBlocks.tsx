import Link from 'next/link'
import React from 'react'
import { Hero } from '@/components/Hero'
import { getGroup } from '@/data/site'
import type { Page } from '@/types'
import { Contact } from './Contact'
import { Guide } from './Guide'
import { About, Budget, Cards, Facts, Links, People, Placeholder, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { about: About, budget: Budget, cards: Cards, contact: Contact, facts: Facts, guide: Guide, links: Links, people: People, placeholder: Placeholder, text: Text }

export const RenderPage: React.FC<{ page: Page }> = async ({ page }) => {
  const blocks = page.layout.map(({ blockType, ...props }, i) => {
    const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
    if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
    return <Component key={i} {...props} />
  })
  const group = await getGroup(page.slug)
  if (page.hero.image)
    return (
      <>
        <Hero hero={page.hero} />
        {blocks}
      </>
    )
  if (!group)
    return (
      <>
        <div className="wrap">
          <Hero hero={page.hero} />
        </div>
        {blocks}
      </>
    )
  // The patient pages keep the list of their group beside the text, as the centre's own website does.
  return (
    <div className="wrap with-side">
      <article className="reading">
        <Hero hero={page.hero} />
        {blocks}
      </article>
      <nav aria-label={`Pagini: ${group.label}`} className="side">
        <h2>{group.label}</h2>
        <ul>
          {group.links.map((l) => (
            <li key={l.href}>
              <Link aria-current={l.href === `/${page.slug}` ? 'page' : undefined} href={l.href}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
