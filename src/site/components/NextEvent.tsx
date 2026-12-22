import Link from 'next/link'
import React from 'react'
import type { CultureEvent } from '../content'
import { eventPath, fmtDate, fmtHour, VENUES, type Lang } from '../i18n'
import { EventDate } from './EventCard'

/** An upcoming event, wide: the only card that carries a button. */
export function NextEvent({ e, lang, built }: { e: CultureEvent; lang: Lang; built: number }) {
  const ro = lang === 'ro'
  return (
    <article className="card card-next">
      <EventDate built={built} e={e} lang={lang} />
      <div className="card-text">
        <h3>
          <Link href={eventPath(e.slug)[lang]}>{e.title[lang]}</Link>
        </h3>
        <p>
          <strong>
            {fmtDate(e.sessions[0]!.at, lang)}, {fmtHour(e.sessions[0]!.at, lang)}
          </strong>
          <br />
          {VENUES[e.venue]![lang]}
          {e.price && (
            <>
              . {ro ? 'Bilet: ' : 'Jegyár: '}
              {e.price[lang]}
            </>
          )}
        </p>
        <p>{e.lead[lang]}</p>
        <Link className="btn" href={eventPath(e.slug)[lang]}>
          {ro ? 'Detalii și bilete' : 'Részletek és jegyek'}
          <span className="sr">: {e.title[lang]}</span>
        </Link>
      </div>
    </article>
  )
}
