import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getLawyers } from '@/data/site'
import type { Action, Registers } from '@/types'
import { LawyerList } from './LawyerList'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { of: keyof Registers; search?: boolean; note?: string; actions?: Action[] }

/** One of the bar's registers, from lawyers.json. */
export async function Lawyers({ of, search, note, actions, ...section }: Props) {
  const list = (await getLawyers())[of]
  return (
    <Section {...section}>
      <LawyerList list={list} search={search} />
      {note && <p className="note">{joined(note)}</p>}
      <Buttons actions={actions} />
    </Section>
  )
}
