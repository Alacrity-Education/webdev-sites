import React from 'react'
import { type TestGroup, TestSearch } from '@/components/TestSearch'
import { getGlobal } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** content/globals/tests.json */
export const Tests: React.FC<SectionProps & { example: string }> = async ({ example, ...section }) => (
  <Section {...section}>
    <TestSearch example={example} groups={(await getGlobal<{ groups: TestGroup[] }>('tests')).groups} />
  </Section>
)
