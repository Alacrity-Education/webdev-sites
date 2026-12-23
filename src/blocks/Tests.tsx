import React from 'react'
import { TestSearch } from '@/components/TestSearch'
import { getGlobal, getLab } from '@/data/site'
import type { Tests } from '@/types'
import { Section, type SectionProps } from './Section'

/** The whole list, with search and groups. */
export const TestsBlock: React.FC<SectionProps> = async (section) => {
  const [t, { contact }] = await Promise.all([getGlobal<Tests>('tests'), getLab()])
  return (
    <Section {...section}>
      <TestSearch example={t.example} groups={t.groups} phone={contact.phone} />
    </Section>
  )
}
