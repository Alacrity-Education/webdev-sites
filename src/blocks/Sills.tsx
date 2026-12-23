import React from 'react'
import { SillPicker } from '@/components/SillPicker'
import { getContact } from '@/data/site'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

export type Depth = { mm: number; code: string }
export type Colour = { name: string; code: string; image: Media }

/** Depths and colours of the sills with their codes; choosing one of each writes the request. */
export async function Sills({ depths, colours, ...section }: SectionProps & { depths: Depth[]; colours: Colour[] }) {
  const { email, phones } = await getContact()
  return (
    <Section {...section}>
      <SillPicker colours={colours} depths={depths} email={email} phone={phones[0]!} />
    </Section>
  )
}
