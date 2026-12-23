import React from 'react'
import { MachineCard } from '@/components/MachineCard'
import { getMachines } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The machines of one group, as cards. */
export const Machines = async ({ group, except, where, ...section }: SectionProps & { group: string; except?: string; where?: boolean }) => {
  const list = (await getMachines()).filter((m) => m.group === group && m.slug !== except)
  return (
    <Section {...section}>
      <ul className="cards" data-n={list.length}>
        {list.map((m) => (
          <MachineCard key={m.slug} machine={m} where={where} />
        ))}
      </ul>
    </Section>
  )
}
