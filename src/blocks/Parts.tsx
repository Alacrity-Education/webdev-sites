import React from 'react'
import { PartFinder } from '@/components/PartFinder'
import { getGlobal } from '@/data/site'
import type { Contact, PartLists } from '@/types'
import { Section, type SectionProps } from './Section'

/** The part finder of one material (content/globals/parts.json). */
export async function Parts({ material, name, ...section }: SectionProps & { material: keyof PartLists; name: string }) {
  const [lists, c] = await Promise.all([getGlobal<PartLists>('parts'), getGlobal<Contact>('contact')])
  return (
    <Section {...section}>
      <PartFinder email={c.email} list={lists[material]} material={name} store={`piese-${material}`} />
    </Section>
  )
}
