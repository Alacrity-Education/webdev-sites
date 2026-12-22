import React from 'react'

import { getClubs, getCompetitions, type Img } from '@/components/site/content'
import { A, nb, Photo, Rich, Section, type Common } from '@/components/site/ui'
import { formatRange } from '@/components/site/dates'

import { CalendarFilter } from './Calendar.client'
import { ClubFilter } from './Clubs.client'

/** The whole calendar, with filters by year and discipline. */
export const Calendar: React.FC<Common> = async (rest) => {
  const events = (await getCompetitions()).map((e) => ({
    ...e,
    year: e.start.slice(0, 4),
    when: nb(formatRange(e.start, e.end)),
    place: nb(e.place),
    note: e.note && nb(e.note),
  }))
  return (
    <Section {...rest}>
      <CalendarFilter events={events} />
    </Section>
  )
}

/** Home page: the last published competitions, beside a photo. */
export const LastCompetitions: React.FC<
  Common & { year: string; image: Img; caption: string }
> = async ({ year, image, caption, ...rest }) => {
  const events = (await getCompetitions())
    .filter((e) => e.start.startsWith(year))
    .sort((a, b) => a.start.localeCompare(b.start))
  return (
    <Section {...rest}>
      <div className="split">
        <ul className="events">
          {events.map((e) => (
            <li key={e.discipline + e.stage + e.start}>
              <p className="events__when">{nb(formatRange(e.start, e.end))}</p>
              <h3>{nb(`${e.discipline}, ${e.stage}`)}</h3>
              <p>{nb(e.place)}</p>
            </li>
          ))}
        </ul>
        <figure>
          <Photo image={image} />
          <figcaption>
            <Rich text={caption} />
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}

/** The register of clubs: search by name or town, choose a county. */
export const Clubs: React.FC<Common> = async (rest) => (
  <Section {...rest}>
    <ClubFilter clubs={await getClubs()} />
  </Section>
)

/** What people come for, on the front page. */
export const Tasks: React.FC<Common & { items: { title: string; text: string; href: string }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="tasks">
      {items.map((t) => (
        <li key={t.href}>
          <h3>
            <A href={t.href}>{nb(t.title)}</A>
          </h3>
          <p>{nb(t.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
