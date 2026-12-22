import React from 'react'
import { getOffice } from '@/data/site'
import { OfficeHours } from './OfficeHours'
import { Section, type SectionProps } from './Section'

/** Opening hours of the secretariat and of the cash desk, from content/globals/office.json. */
export async function Office({ children, ...section }: SectionProps & { children?: React.ReactNode }) {
  const { secretariat, casierie } = await getOffice()
  return (
    <Section {...section}>
      <OfficeHours casierie={casierie} secretariat={secretariat} />
      {children}
    </Section>
  )
}
