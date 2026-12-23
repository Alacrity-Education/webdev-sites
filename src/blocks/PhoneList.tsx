import React from 'react'
import { Phones } from '@/components/Phones'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'
import { Section, type SectionProps } from './Section'

/** Which number to call for what. */
export const PhoneList: React.FC<SectionProps> = async (section) => (
  <Section {...section}>
    <div className={section.title ? undefined : 'phones-page'}>
      <Phones departments={(await getGlobal<Company>('company')).departments} heading={section.title ? 'h3' : 'h2'} />
    </div>
  </Section>
)
