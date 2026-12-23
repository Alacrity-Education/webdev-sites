import React from 'react'
import { getPotatoes } from '@/data/site'
import { PotatoList } from './PotatoList'
import { Section, type SectionProps } from './Section'

export async function Potatoes(section: SectionProps) {
  return (
    <Section {...section}>
      <PotatoList potatoes={await getPotatoes()} />
    </Section>
  )
}
