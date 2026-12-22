import Link from 'next/link'
import React from 'react'
import { ROUTES, type Lang } from '../i18n'
import { CLUBS, SHOWS } from './copy'

/** The subscription's three shows. */
export function Shows({ lang }: { lang: Lang }) {
  return (
    <ol className="cards cards-3">
      {SHOWS.map((s) => (
        <li className="card" key={s.title}>
          <div className="card-text">
            <h3 lang={s.title === 'Clean Hands' ? 'en' : 'ro'}>{s.title}</h3>
            <p>
              {s.by[lang]}
              <br />
              {lang === 'ro' ? 'Regia: ' : 'Rendező: '}
              {s.dir}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** The clubs, each with one petal of the logo: the site's only ornament. */
export function ClubNames({ lang }: { lang: Lang }) {
  return (
    <ul className="petals">
      {CLUBS.map((c) => (
        <li className={`petal tone-${c.tone}`} key={c.id.ro}>
          <span>
            <Link href={`${ROUTES.clubs[lang]}#${c.id[lang]}`}>{c.name[lang]}</Link>
            {c.fee && <small className="fee">{c.fee[lang]}</small>}
          </span>
        </li>
      ))}
    </ul>
  )
}
