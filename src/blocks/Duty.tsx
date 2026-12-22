import React from 'react'
import { getBar } from '@/data/site'
import { DutyMonths } from './DutyMonths'
import { Section, type SectionProps } from './Section'

/** Duty rosters by month, from bar.json. */
export async function Duty(section: SectionProps) {
  const { duty } = await getBar()
  return (
    <Section {...section}>
      <DutyMonths {...duty} />
    </Section>
  )
}
