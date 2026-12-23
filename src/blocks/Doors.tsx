import React from 'react'
import { DoorModels } from '@/components/DoorModels'
import { PaletteView } from '@/components/PaletteView'
import { getContact, getFoils } from '@/data/site'
import { Section, type SectionProps } from './Section'

export async function Doors({ models, ...section }: SectionProps & { models: string[] }) {
  const [foils, { email, phones }] = await Promise.all([getFoils(), getContact()])
  return (
    <Section {...section}>
      <DoorModels email={email} foils={foils.filter((f) => f.ro)} models={models} phone={phones[0]!} />
    </Section>
  )
}

export async function Palette({ model, ...section }: SectionProps & { model: string }) {
  return (
    <Section {...section}>
      <PaletteView foils={await getFoils()} model={model} />
    </Section>
  )
}
