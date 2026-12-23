import React from 'react'
import { Models } from '@/components/Models'
import { getContact, getModels } from '@/data/site'
import type { Style } from '@/types'
import { Section, type SectionProps } from './Section'

/** The pergolas of one style, in rows of uncropped pictures. */
export async function Pergolas({ style, rows, ...section }: SectionProps & { style: Style; rows: number[][] }) {
  const models = (await getModels()).filter((m) => m.kind === 'pergola' && m.style === style)
  return (
    <Section {...section}>
      <Models contact={await getContact()} models={models} rows={rows} />
    </Section>
  )
}
