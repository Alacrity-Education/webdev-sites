import React from 'react'

import { getEvents, type LinkItem } from '@/components/ccs/content'
import { A, EventCard, Section } from '@/components/ccs/ui'

const FACEBOOK = 'https://www.facebook.com/CCSIASI'
/** The day the official site was last read for this prototype. */
const CHECKED = '22 decembrie 2026'

const NothingAnnounced: React.FC = () => (
  <div className="box">
    <h3>Niciun eveniment viitor anunțat</h3>
    <p>
      Pe site-ul oficial, la {CHECKED}. Anunțurile de ultimă oră pot apărea întâi pe{' '}
      <A href={FACEBOOK}>pagina de Facebook a CCS Iași</A>.
    </p>
  </div>
)

/** Upcoming events, then past ones: all of them, or the latest `limit` with links. */
export const Agenda = async ({
  heading,
  archiveHeading,
  limit,
  link,
  tint,
}: {
  heading: string
  archiveHeading: string
  limit?: number
  link?: LinkItem
  tint?: boolean
}) => {
  const { upcoming, past } = await getEvents()
  return (
    <Section heading={heading} link={link} tint={tint}>
      {upcoming.length ? (
        <ul className="cards">
          {upcoming.map((e) => (
            <EventCard key={e.slug} event={e} full={!limit} />
          ))}
        </ul>
      ) : (
        <NothingAnnounced />
      )}
      <h3 className="subheading">{archiveHeading}</h3>
      <ul className="cards">
        {past.slice(0, limit).map((e) => (
          <EventCard key={e.slug} event={e} full={!limit} />
        ))}
      </ul>
    </Section>
  )
}
