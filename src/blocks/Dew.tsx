import React from 'react'
import { DewPoint } from '@/components/DewPoint'
import { getGlobal } from '@/data/site'
import { Section, type SectionProps } from './Section'

export type DewTable = { humidity: number[]; rows: { t: number; values: number[] }[] }

export async function Dew(section: SectionProps) {
  const table = await getGlobal<DewTable>('punct-de-roua')
  return (
    <Section {...section}>
      <DewPoint table={table} />
    </Section>
  )
}
