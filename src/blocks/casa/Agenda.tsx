import React from 'react'

import { getEvents, getFooter, type LinkItem } from '@/components/casa/content'
import { PastEvents, UpcomingEvents } from '@/components/casa/EventList'
import { Section, type Common } from '@/components/casa/ui'

const load = async () => {
  const [events, { contact }] = [await getEvents(), await getFooter()]
  return {
    // The cards need no long text.
    events: events.map((e) => ({ ...e, body: [], programme: undefined, gallery: undefined })),
    built: new Date().toISOString().slice(0, 10),
    facebook: contact.facebook,
  }
}

/** Home page: what is coming, then the latest `limit` past events. Without a limit: all past ones. */
export const Agenda = async ({
  limit,
  ...section
}: Common & { limit?: number; link?: LinkItem }) => {
  const { facebook, ...rest } = await load()
  return (
    <Section {...section}>
      {limit && <UpcomingEvents {...rest} facebook={facebook} />}
      {limit && <h3 className="subheading">Au avut loc</h3>}
      <PastEvents {...rest} limit={limit} as={limit ? 'h4' : 'h3'} />
    </Section>
  )
}

export const Upcoming = async (section: Common) => (
  <Section {...section}>
    <h2 className="sr-only">Evenimente viitoare</h2>
    <UpcomingEvents {...await load()} />
  </Section>
)
