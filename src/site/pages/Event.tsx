import Link from 'next/link'
import React from 'react'
import { EventCard, EventDate } from '../components/EventCard'
import { Ext } from '../components/Ext'
import { Pic } from '../components/Pic'
import { Status, Until } from '../components/Status'
import { endsAt, getEvents, venuePhoto } from '../content'
import {
  BOOKING,
  fmtDate,
  fmtDay,
  fmtHour,
  fmtTime,
  KINDS,
  LANGS,
  OFFICIAL,
  ROUTES,
  VENUES,
  type Lang,
} from '../i18n'

const utc = (at: string) => new Date(at).toISOString().replace(/[-:]|\.\d{3}/g, '')

export async function EventPage({ lang, slug }: { lang: Lang; slug: string }) {
  const ro = lang === 'ro'
  const built = Date.now()
  const events = await getEvents()
  const at = events.findIndex((x) => x.slug === slug)
  const e = events[at]!
  const ends = endsAt(e)
  const photo = await venuePhoto(e)
  // Neighbours in time, newest first, around this one.
  const others = events.filter((x) => x !== e && !x.status)
  const from = Math.max(0, Math.min(at - 1, others.length - 4))
  const near = others.slice(from, from + 4)
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Centrul Cultural Carei//propunere//RO',
    ...e.sessions.flatMap((s, i) => [
      'BEGIN:VEVENT',
      `UID:${e.id}-${i}@culturacarei`,
      `DTSTAMP:${utc(`${e.published}T12:00:00Z`)}`,
      `DTSTART:${utc(s.at)}`,
      ...(s.end ? [`DTEND:${utc(s.end)}`] : []),
      `SUMMARY:${e.title[lang].replace(/([,;])/g, '\\$1')}`,
      `LOCATION:${VENUES[e.venue]![lang].replace(/([,;])/g, '\\$1')}`,
      'END:VEVENT',
    ]),
    'END:VCALENDAR',
    '',
  ].join('\r\n')
  return (
    <>
      <article className="wrap event">
        <div className="event-main">
          <p className="crumb">
            <Link href={ROUTES.program[lang]}>{ro ? 'Evenimente' : 'Események'}</Link>
          </p>
          <h1>{e.title[lang]}</h1>
          {e.sub && <p className="sub">{e.sub[lang]}</p>}
          <p>
            <Status built={built} ends={ends} lang={lang} status={e.status} />
          </p>
          <dl className="facts">
            <dt>{ro ? 'Când' : 'Mikor'}</dt>
            <dd>
              {e.when
                ? e.when[lang]
                : e.sessions.map((s) => (
                    <span className="session" key={s.at}>
                      {fmtDate(s.at, lang)}, {fmtHour(s.at, lang)}
                      {s.end && `–${fmtTime(s.end)}`}
                      {s.note && <small>{s.note[lang]}</small>}
                    </span>
                  ))}
            </dd>
            <dt>{ro ? 'Unde' : 'Hol'}</dt>
            <dd>{VENUES[e.venue]![lang]}</dd>
            <dt>{ro ? 'Preț' : 'Ár'}</dt>
            <dd>
              {e.price
                ? e.price[lang]
                : ro
                  ? 'nu este publicat în anunț'
                  : 'a közlemény nem tartalmazza'}
            </dd>
            <dt>{ro ? 'Prezintă' : 'Bemutatja'}</dt>
            <dd>{e.by[lang]}</dd>
            <dt>{ro ? 'Fel și limbă' : 'Típus és nyelv'}</dt>
            <dd>
              {KINDS[e.kind][lang]}, {e.lang.map((l) => LANGS[l][lang]).join(ro ? ' și ' : ' és ')}
              {e.subtitles && `, ${e.subtitles[lang]}`}
            </dd>
            {e.duration && (
              <>
                <dt>{ro ? 'Durată' : 'Időtartam'}</dt>
                <dd>{e.duration >= 20 && ro ? `${e.duration} de minute` : `${e.duration} perc`}</dd>
              </>
            )}
            {e.age && (
              <>
                <dt>{ro ? 'Vârstă' : 'Korosztály'}</dt>
                <dd>{e.age[lang]}</dd>
              </>
            )}
          </dl>
          <p className="intro">{e.lead[lang]}</p>
          {e.body[lang].map((p) => (
            <p key={p}>{p}</p>
          ))}
          {e.credits && (
            <dl className="credits">
              {e.credits.map(([k, v]) => (
                <React.Fragment key={k.ro}>
                  <dt>{k[lang]}</dt>
                  <dd>{v}</dd>
                </React.Fragment>
              ))}
            </dl>
          )}
          {e.tickets && (
            <Until built={built} until={ends}>
              <div className="panel">
                <h2>{ro ? 'Bilete' : 'Jegyek'}</h2>
                <p>
                  {e.tickets[lang].split(BOOKING.label).flatMap((t, i) =>
                    i
                      ? [
                          <a href={BOOKING.href} key={i}>
                            {BOOKING.label}
                          </a>,
                          t,
                        ]
                      : [t],
                  )}
                </p>
                <a
                  className="btn"
                  download={`${e.slug}.ics`}
                  href={`data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`}
                >
                  {ro ? 'Adaugă în calendar' : 'Hozzáadás a naptárhoz'}
                </a>
              </div>
            </Until>
          )}
          <p className="source">
            {ro ? 'Sursa: anunțul publicat pe ' : 'Forrás: a közlemény közzétéve: '}
            {fmtDay(e.published, lang)}
            {ro ? ', pe ' : ', '}
            <Ext href={`${OFFICIAL}evenimente.html`} lang={lang}>
              www.culturacarei.ro
            </Ext>
          </p>
        </div>
        <div className="event-side">
          {photo ? (
            <figure>
              <Pic
                className="photo"
                eager
                lang={lang}
                photo={photo}
                sizes="(min-width:861px) 480px, 100vw"
              />
              <figcaption>
                {e.venue === 'teatru'
                  ? ro
                    ? 'Sala Teatrului Municipal, fotografie de prezentare.'
                    : 'A Városi Színház terme, illusztráció.'
                  : ro
                    ? 'Clădirea Centrului Cultural, fotografie de prezentare.'
                    : 'A Művelődési Központ épülete, illusztráció.'}
              </figcaption>
            </figure>
          ) : (
            <EventDate built={built} e={e} lang={lang} />
          )}
        </div>
      </article>
      <section className="sec wrap">
        <h2>{ro ? 'Din aceeași perioadă' : 'Ugyanebből az időszakból'}</h2>
        <div className="cards">
          {near.map((x) => (
            <EventCard built={built} e={x} key={x.id} lang={lang} />
          ))}
        </div>
      </section>
    </>
  )
}
