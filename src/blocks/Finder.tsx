import React from 'react'
import { FinderTable } from '@/components/FinderTable'
import { getGlobal } from '@/data/site'
import type { Catalog } from '@/types'
import { DataNote } from './Models'
import { Section, type SectionProps } from './Section'

export async function Finder(section: SectionProps) {
  const { domains, models } = await getGlobal<Catalog>('catalog')
  return (
    <Section {...section} tone="pale">
      <DataNote />
      <FinderTable links={Object.fromEntries(domains.map((d) => [d.letter.toLowerCase(), `/produse/${d.slug}`]))} models={models} />
    </Section>
  )
}
