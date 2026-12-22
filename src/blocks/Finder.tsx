import React from 'react'
import { ProductSearch } from '@/components/ProductSearch'
import { getProducts } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Search over all products by name, MOD, product code or material. `pages` says on which page each category is. */
export const Finder: React.FC<SectionProps & { pages: Record<string, { page: string; label: string }> }> = async ({ pages, ...section }) => {
  const items = (await getProducts()).map((p) => {
    const at = pages[p.category]
    if (!at) throw new Error(`finder: no page for category "${p.category}"`)
    return { name: p.name, code: p.code, text: p.text, group: at.label, href: `${at.page}#${p.slug}`, more: [p.maker, ...p.rows.map((r) => r.value)].join(' ') }
  })
  return (
    <Section {...section}>
      <ProductSearch items={items} />
    </Section>
  )
}
