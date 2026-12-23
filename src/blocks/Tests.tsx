import React from 'react'
import { TestSearch } from '@/components/TestSearch'
import { getClinic, getTests } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The whole list, with search and groups. */
export const TestsBlock: React.FC<SectionProps> = async (section) => {
  const [t, { contact }] = await Promise.all([getTests(), getClinic()])
  return (
    <Section {...section}>
      <TestSearch example={t.example} groups={t.groups} phone={contact.phone} />
    </Section>
  )
}
