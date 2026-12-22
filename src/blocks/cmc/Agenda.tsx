import React from 'react'

import { getEvents, getFooter, type LinkItem } from '@/components/cmc/content'
import { EventList } from '@/components/cmc/EventList'
import { Section, type Common } from '@/components/cmc/ui'

/** All events, the latest `limit`, or only those marked for /tara-fagarasului. */
export const Agenda = async ({
  limit,
  only,
  ...section
}: Common & { limit?: number; only?: 'tara'; link?: LinkItem }) => {
  const [events, { contact }] = [await getEvents(), await getFooter()]
  return (
    <Section {...section}>
      <EventList
        // The cards need no long text.
        events={events.filter((e) => !only || e.tara).map((e) => ({ ...e, body: [], programme: undefined }))}
        built={new Date().toISOString().slice(0, 10)}
        limit={limit}
        plain={Boolean(only)}
        facebook={contact.facebook}
      />
    </Section>
  )
}
