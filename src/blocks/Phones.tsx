import React from 'react'
import { FactList } from '@/components/FactList'
import { Buttons } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Place } from '@/types'
import { Section, type SectionProps } from './Section'

/** Who answers at which number, from content/globals/places.json. */
export async function Phones({ actions, ...section }: SectionProps & { actions?: Action[] }) {
  const { places } = await getGlobal<{ places: Place[] }>('places')
  return (
    <Section {...section}>
      <FactList
        items={places.map((p) => ({ label: `${p.kind}: ${p.name}`, value: p.phones.map((t) => `${t.label}: [${t.number}](tel:${t.tel})`).join('\n') }))}
      />
      <Buttons actions={actions} />
    </Section>
  )
}
