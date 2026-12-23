import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { DoctorBlock, DoctorsBlock, Staff } from './Doctors'
import { Prices, Reimbursed, Tests } from './Prices'
import { Details, Facts, Gallery, List, Photo, Placeholder, Text } from './Simple'
import { SpecialtiesBlock } from './Specialties'
import { Plan, Timetable } from './Timetable'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  contact: Contact,
  details: Details,
  doctor: DoctorBlock,
  doctors: DoctorsBlock,
  facts: Facts,
  gallery: Gallery,
  list: List,
  photo: Photo,
  placeholder: Placeholder,
  plan: Plan,
  prices: Prices,
  reimbursed: Reimbursed,
  specialties: SpecialtiesBlock,
  staff: Staff,
  tests: Tests,
  text: Text,
  timetable: Timetable,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
