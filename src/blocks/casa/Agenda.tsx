import React from 'react'

import { getEvents, getFooter, type LinkItem } from '@/components/casa/content'
import { EventList } from '@/components/casa/EventList'
import { Section, type Common } from '@/components/casa/ui'

/** All events, or the latest `limit`. */
export const Agenda = async ({
  limit,
  ...section
}: Common & { limit?: number; link?: LinkItem }) => {
  const [events, { house, cinema }] = [await getEvents(), await getFooter()]
  return (
    <Section {...section}>
      <EventList
        // The cards need no long text.
        events={events.map((e) => ({ ...e, body: [], programme: [] }))}
        built={new Date().toISOString().slice(0, 10)}
        limit={limit}
        phone={{ label: house.phone, href: house.phoneHref }}
        films={cinema.programme}
      />
    </Section>
  )
}
