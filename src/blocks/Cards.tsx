import React from 'react'
import { toCard } from '@/components/cards'
import { Buttons } from '@/components/Md'
import { ProductCard } from '@/components/ProductCard'
import { getProducts } from '@/data/site'
import type { Action, Product } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & {
  /** Products by id, or a whole group, or one kind of it. */
  ids?: string[]
  group?: Product['group']
  kind?: string
  actions?: Action[]
}

export async function Cards({ ids, group, kind, actions, ...section }: Props) {
  const all = await getProducts()
  const items = ids
    ? ids.map((id) => {
        const p = all.find((x) => x.id === id)
        if (!p) throw new Error(`content/pages: no product "${id}"`)
        return p
      })
    : all.filter((p) => p.group === group && (!kind || p.kind === kind))
  // Under a heading that already names the kind, the card does not repeat it.
  return (
    <Section {...section}>
      <ul className="cards" data-few={items.length <= 4 || items.length === 8 || undefined}>
        {items.map((p) => (
          <ProductCard card={{ ...toCard(section.lang, p), ...(kind && { sub: undefined }) }} h={section.title ? 'h3' : 'h2'} key={p.id} />
        ))}
      </ul>
      <Buttons actions={actions} lang={section.lang} />
    </Section>
  )
}
