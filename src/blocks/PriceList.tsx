import React from 'react'
import { PriceTable } from '@/components/PriceTable'
import { getGlobal } from '@/data/site'
import type { PriceGroup } from '@/types'
import { Section } from './Section'

export const PriceList = async () => {
  const { groups } = await getGlobal<{ groups: PriceGroup[] }>('imagistica')
  return (
    <Section>
      <PriceTable groups={groups} />
    </Section>
  )
}
