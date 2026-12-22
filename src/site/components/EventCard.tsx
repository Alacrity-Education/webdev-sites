import Link from 'next/link'
import React from 'react'
import { endsAt, type CultureEvent } from '../content'
import { eventPath, fmtDay, KINDS, LANGS, type Lang } from '../i18n'
import { Mark } from './Mark'
import { Pic } from './Pic'
import { Status } from './Status'

/** Poster, or a plate in the colour of the event's kind when no poster can be shown. */
export function Poster({ e, lang, eager }: { e: CultureEvent; lang: Lang; eager?: boolean }) {
  if (e.poster) return <Pic alt="" className="poster-img" eager={eager} lang={lang} photo={e.poster} />
  return (
    <span aria-hidden="true" className={`plate k-${e.kind}`}>
      <span className="plate-title">{e.title[lang]}</span>
      <Mark className="plate-mark" size={56} />
    </span>
  )
}

export function EventCard({ e, lang, built }: { e: CultureEvent; lang: Lang; built: number }) {
  return (
    <article className="card">
      <Link className="card-link" href={eventPath(e.slug)[lang]}>
        <span className="card-poster">
          <Poster e={e} lang={lang} />
        </span>
        <span className="card-date">
          {e.span ? e.span[lang] : fmtDay(e.sessions[0]!.at, lang)}{' '}
          <Status built={built} ends={endsAt(e)} lang={lang} status={e.status} />
        </span>
        <h3 className="card-title">{e.title[lang]}</h3>
      </Link>
      <p className="card-meta">
        {KINDS[e.kind][lang]}, {e.lang.map((l) => LANGS[l][lang]).join(lang === 'ro' ? ' și ' : ' és ')}
      </p>
    </article>
  )
}
