import Link from 'next/link'
import React from 'react'
import { endsAt, type CultureEvent } from '../content'
import { dateParts, eventPath, KINDS, LANGS, type Lang } from '../i18n'
import { DateBlock, Status } from './Status'

/** The date as the picture of an event: partner theatres' posters are not ours to show. */
export function EventDate({ e, lang, built }: { e: CultureEvent; lang: Lang; built: number }) {
  const { day, month } = dateParts(e.sessions[0]!.at, lang)
  return (
    <DateBlock built={built} ends={endsAt(e)} off={Boolean(e.status)}>
      {e.span ? (
        <span className="date-span">{e.span[lang]}</span>
      ) : lang === 'ro' ? (
        <>
          <span className="date-day">{day}</span> <span>{month}</span>
        </>
      ) : (
        <>
          <span>{month}</span> <span className="date-day">{day}</span>
        </>
      )}
    </DateBlock>
  )
}

export function EventCard({ e, lang, built }: { e: CultureEvent; lang: Lang; built: number }) {
  return (
    <article className="card card-event">
      <EventDate built={built} e={e} lang={lang} />
      <div className="card-text">
        <h3>
          <Link className="card-link" href={eventPath(e.slug)[lang]}>
            {e.title[lang]}
          </Link>
        </h3>
        <p className="small">
          {KINDS[e.kind][lang]},{' '}
          {e.lang.map((l) => LANGS[l][lang]).join(lang === 'ro' ? ' și ' : ' és ')}
        </p>
        {e.status && (
          <p>
            <Status built={built} ends={endsAt(e)} lang={lang} status={e.status} />
          </p>
        )}
      </div>
    </article>
  )
}
