import React from 'react'

import { getEvents, getFooter } from '@/components/site/content'
import { EventList, NextEvent } from '@/components/site/EventList'

const lists = async () => ({
  // The cards need no long text.
  events: (await getEvents()).map((e) => ({ ...e, body: [] })),
  built: new Date().toISOString().slice(0, 10),
  facebook: (await getFooter()).contact.facebook,
})

export const HomeAgenda = async () => <NextEvent {...await lists()} />

export const Agenda = async () => (
  <section className="section">
    <div className="wrap">
      <EventList {...await lists()} />
    </div>
  </section>
)
