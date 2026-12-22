import Link from 'next/link'
import React from 'react'
import { Archive, type Month } from '../components/Archive'
import { EventCard, Poster } from '../components/EventCard'
import { Until } from '../components/Status'
import { endsAt, getEvents } from '../content'
import { eventPath, fmtDate, fmtHour, fmtMonth, OFFICIAL, ROUTES, VENUES, type Lang } from '../i18n'

export async function ProgramPage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const built = Date.now()
  const events = await getEvents()
  const upcoming = events.filter((e) => endsAt(e) > built && !e.status).reverse()
  const months: Month[] = []
  for (const e of events) {
    if (upcoming.includes(e)) continue
    const key = e.sessions[0]!.at.slice(0, 7)
    let m = months.find((x) => x.key === key)
    if (!m) months.push((m = { key, title: fmtMonth(key, lang), items: [] }))
    m.items.push({ key: e.id, kind: e.kind, langs: e.lang, node: <EventCard built={built} e={e} lang={lang} /> })
  }
  const none = (
    <p className="intro">
      {ro ? 'Momentan nu este anunțat niciun eveniment nou. ' : 'Jelenleg nincs meghirdetett új esemény. '}
      <a href={OFFICIAL}>{ro ? 'Verifică site-ul oficial' : 'Nézze meg a hivatalos oldalt'}</a>.
    </p>
  )
  const last = upcoming[upcoming.length - 1]
  return (
    <>
      <div className="wrap page-head">
        <h1>{ro ? 'Program' : 'Műsor'}</h1>
      </div>
      <section className="wrap upcoming">
        <h2 className="sr">{ro ? 'Evenimente viitoare' : 'Közelgő események'}</h2>
        {last ? (
          <Until after={none} built={built} until={endsAt(last)}>
            {upcoming.map((e) => (
              <Until built={built} key={e.id} until={endsAt(e)}>
                <article className="next">
                  <div className="next-text">
                    <p className="next-date">
                      {fmtDate(e.sessions[0]!.at, lang)}, {fmtHour(e.sessions[0]!.at, lang)}
                    </p>
                    <h3 className="next-title">
                      <Link href={eventPath(e.slug)[lang]}>{e.title[lang]}</Link>
                    </h3>
                    <p>{e.lead[lang]}</p>
                    <p>
                      {VENUES[e.venue]![lang]}
                      {e.price && <>. {ro ? 'Bilet: ' : 'Jegyár: '}{e.price[lang]}</>}
                    </p>
                    <Link className="btn" href={eventPath(e.slug)[lang]}>
                      {ro ? 'Detalii și bilete' : 'Részletek és jegyek'}
                    </Link>
                  </div>
                  <div className="next-poster">
                    <Poster e={e} eager lang={lang} />
                  </div>
                </article>
              </Until>
            ))}
          </Until>
        ) : (
          none
        )}
        <p className="aside-note">
          {ro
            ? 'În stagiunea 2026–2027 mai vin trei spectacole pe bază de abonament, ale căror date nu sunt încă publicate. '
            : 'A 2026–2027-es évadban még három bérletes előadás várható, amelyek időpontját még nem tették közzé. '}
          <Link href={ROUTES.subscriptions[lang]}>{ro ? 'Vezi abonamentele' : 'A bérletekről'}</Link>
        </p>
      </section>
      <section className="wrap archive">
        <h2>{ro ? 'Evenimente trecute' : 'Korábbi események'}</h2>
        <p className="intro">
          {ro ? 'Decembrie 2025 – decembrie 2026. Pentru anii anteriori, vezi ' : '2025. december – 2026. december. A korábbi évek: '}
          <a href={`${OFFICIAL}evenimente.html`}>{ro ? 'arhiva de pe site-ul oficial' : 'a hivatalos oldal archívuma'}</a>.
        </p>
        <Archive lang={lang} months={months} />
      </section>
    </>
  )
}
