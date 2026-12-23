import React from 'react'
import { toCard } from '@/components/cards'
import { Catalog } from '@/components/Catalog'
import { getProducts } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Search in all the equipment; shows products only after something is typed. */
export async function Search(section: SectionProps) {
  const items = (await getProducts()).filter((p) => p.group === 'echipamente')
  return (
    <Section {...section}>
      <Catalog cards={items.map((p) => toCard(section.lang, p, true))} lang={section.lang} quiet search />
    </Section>
  )
}
