import React from 'react'
import { Models } from '@/components/Models'
import { getContact, getModels } from '@/data/site'
import type { Style } from '@/types'
import { Section, type SectionProps } from './Section'

/** The entrance canopies, all or of one style. Their pictures stand on white and are shown whole. */
export async function Canopies({ style, ...section }: SectionProps & { style: Style | 'all' }) {
  const models = (await getModels()).filter((m) => m.kind === 'copertina' && (style === 'all' || m.style === style))
  return (
    <Section {...section}>
      <Models contact={await getContact()} models={models} />
    </Section>
  )
}
