import React from 'react'
import { ColourPicker } from '@/components/ColourPicker'
import { getGlobal } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The twelve colours of the company's chart, tried on a drawn window. */
export async function Colours(section: SectionProps) {
  const { colours } = await getGlobal<{ colours: { name: string; hex: string }[] }>('colours')
  return (
    <Section {...section}>
      <ColourPicker colours={colours} />
    </Section>
  )
}
