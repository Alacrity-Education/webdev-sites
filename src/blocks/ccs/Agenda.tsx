import Link from 'next/link'
import React from 'react'

import { getEvents, type EventDoc, type LinkItem } from '@/components/ccs/content'
import { A, Photo } from '@/components/ccs/ui'

type Props = {
  variant: 'home' | 'full'
  heading: string
  archiveHeading?: string
  limit?: number
  link?: LinkItem
}

const FACEBOOK = 'https://www.facebook.com/CCSIASI'
/** The day the official site was last read for this prototype. */
const CHECKED = '22 decembrie 2026'

const NothingAnnounced: React.FC = () => (
  <div className="nothing">
    <p className="nothing__big">Niciun eveniment viitor anunțat</p>
    <p>
      Pe site-ul oficial, la {CHECKED}. Anunțurile de ultimă oră pot apărea întâi pe{' '}
      <a href={FACEBOOK} rel="noopener">
        pagina de Facebook a CCS Iași
      </a>
      .
    </p>
  </div>
)

const EventRow: React.FC<{ e: EventDoc; short?: boolean }> = ({ e, short }) => (
  <li className="event" id={e.slug}>
    <div className="event__poster">
      {e.image ? (
        <Photo image={e.image} sizes="(max-width: 700px) 100vw, 360px" />
      ) : (
        <span className="event__year" aria-hidden="true">
          {e.start.slice(8)}.{e.start.slice(5, 7)}
        </span>
      )}
    </div>
    <div className="event__text">
      <p className="event__date">
        <time dateTime={e.start}>{e.dateText}</time>
      </p>
      <h3>{short ? <Link href={`/evenimente#${e.slug}`}>{e.title}</Link> : e.title}</h3>
      <p className="event__place">{e.place}</p>
      {!short && (
        <>
          <p>{e.summary}</p>
          {e.note && <p className="small">{e.note}</p>}
          <p className="event__links">
            {e.clubs.map((c) => (
              <Link key={c.slug} href={`/cluburi/${c.slug}`}>
                {c.name}
              </Link>
            ))}
            <a href={e.source} rel="noopener" aria-label={`Anunțul oficial: ${e.title}`}>
              Anunțul oficial
            </a>
          </p>
        </>
      )}
    </div>
  </li>
)

export const Agenda = async ({ variant, heading, archiveHeading, limit, link }: Props) => {
  const { upcoming, past } = await getEvents()

  if (variant === 'home')
    return (
      <section className="section band-mist">
        <div className="wrap agenda-home">
          <div>
            <h2 className="display">{heading}</h2>
            {upcoming.length ? (
              <ul className="events">
                {upcoming.map((e) => (
                  <EventRow key={e.slug} e={e} short />
                ))}
              </ul>
            ) : (
              <NothingAnnounced />
            )}
          </div>
          <div>
            <h3 className="agenda-home__sub">Ultimele anunțate, deja încheiate</h3>
            <ul className="events events--short">
              {past.slice(0, limit).map((e) => (
                <EventRow key={e.slug} e={e} short />
              ))}
            </ul>
            {link && (
              <p className="more">
                <A href={link.href}>{link.label}</A>
              </p>
            )}
          </div>
        </div>
      </section>
    )

  const years = [...new Set(past.map((e) => e.start.slice(0, 4)))]
  return (
    <>
      <section className="section wrap">
        <h2 className="display">{heading}</h2>
        {upcoming.length ? (
          <ul className="events">
            {upcoming.map((e) => (
              <EventRow key={e.slug} e={e} />
            ))}
          </ul>
        ) : (
          <NothingAnnounced />
        )}
      </section>
      <section className="section wrap section--tight">
        <h2 className="display">{archiveHeading}</h2>
        {years.map((y) => (
          <section key={y} className="year" aria-label={`Evenimente din ${y}`}>
            <p className="year__label">{y}</p>
            <ul className="events">
              {past
                .filter((e) => e.start.startsWith(y))
                .map((e) => (
                  <EventRow key={e.slug} e={e} />
                ))}
            </ul>
          </section>
        ))}
      </section>
    </>
  )
}
