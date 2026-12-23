import React from 'react'
import { type Group, Picker } from './Picker'
import { Section, type SectionProps } from './Section'

/** Products a visitor can tick for an offer. */
export const Catalog: React.FC<SectionProps & { groups: Group[]; filter?: boolean; note?: string }> = ({ groups, filter, note, ...section }) => (
  <Section {...section}>
    <Picker filter={filter} groups={groups} />
    {note && <p className="muted">{note}</p>}
  </Section>
)
