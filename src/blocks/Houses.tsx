import React from 'react'
import { getModels, photoOf } from '@/data/site'
import { HouseGrid } from './HouseGrid'
import { Section, type SectionProps, Source } from './Section'

export const Houses = async ({ list, filter, source, ...section }: SectionProps & { list: string; filter?: boolean; source?: string }) => {
  const items = (await getModels(list)).map((m) => ({ name: m.name[section.lang], area: m.area, isNew: m.new, photo: photoOf(m, section.lang) }))
  return (
    <Section {...section}>
      <HouseGrid filter={filter} items={items} lang={section.lang} />
      <Source lang={section.lang}>{source}</Source>
    </Section>
  )
}
