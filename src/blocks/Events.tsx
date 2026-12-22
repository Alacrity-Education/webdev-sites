import React from 'react'
import { Buttons } from '@/components/Md'
import { getEvents, getOffice } from '@/data/site'
import type { Action } from '@/types'
import { EventList } from './EventList'
import { Section, type SectionProps } from './Section'

/** Courses, conferences and campaigns from content/events: the ones ahead or running, or the past ones. */
export async function Events({ show, limit, note, actions, ...section }: SectionProps & { show: 'next' | 'past'; limit?: number; note?: string; actions?: Action[] }) {
  const { checked } = await getOffice()
  return (
    <Section {...section}>
      <EventList checked={checked} events={await getEvents()} heading={section.title ? 'h3' : 'h2'} limit={limit} show={show} />
      {note && <p className="note">{note}</p>}
      <Buttons actions={actions} />
    </Section>
  )
}
