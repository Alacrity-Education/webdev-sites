import React from 'react'
import { ColourChart, type Colours } from '@/components/ColourChart'
import { getGlobal } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** content/globals/colours.json */
export async function Chart(section: SectionProps) {
  return (
    <Section {...section}>
      <ColourChart {...await getGlobal<Colours>('colours')} />
    </Section>
  )
}
