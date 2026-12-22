import React from 'react'

import { getEvents, getFooter } from '@/components/site/content'
import { EventList, HomeEvents } from '@/components/site/EventList'

const lists = async () => ({
  // The lists need no long text.
  events: (await getEvents()).map((e) => ({ ...e, body: [], programme: undefined })),
  built: new Date().toISOString().slice(0, 10),
  facebook: (await getFooter()).contact.facebook,
})

export const HomeAgenda = async () => <HomeEvents {...await lists()} />

export const Agenda = async () => (
  <section className="section">
    <div className="wrap">
      <EventList {...await lists()} />
    </div>
  </section>
)
