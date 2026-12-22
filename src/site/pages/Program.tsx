import Link from 'next/link'
import React from 'react'
import { Archive, type Year } from '../components/Archive'
import { EventCard } from '../components/EventCard'
import { Ext } from '../components/Ext'
import { NextEvent } from '../components/NextEvent'
import { Until } from '../components/Status'
import { endsAt, getEvents } from '../content'
import { OFFICIAL, ROUTES, type Lang } from '../i18n'
import { ANCHORS, PHOTOS } from '../nav'

export async function ProgramPage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const built = Date.now()
  const events = await getEvents()
  const upcoming = events.filter((e) => endsAt(e) > built && !e.status).reverse()
  const years: Year[] = []
  for (const e of events) {
    if (upcoming.includes(e)) continue
    const key = e.sessions[0]!.at.slice(0, 4)
    let y = years.find((x) => x.key === key)
    if (!y) years.push((y = { key, items: [] }))
    y.items.push({
      key: e.id,
      kind: e.kind,
      langs: e.lang,
      node: <EventCard built={built} e={e} lang={lang} />,
    })
  }
  const none = (
    <p className="intro">
      {ro
        ? 'Momentan nu este anunțat niciun eveniment nou. '
        : 'Jelenleg nincs meghirdetett új esemény. '}
      <Ext href={OFFICIAL} lang={lang}>
        {ro ? 'Verifică site-ul oficial' : 'Nézze meg a hivatalos oldalt'}
      </Ext>
    </p>
  )
  const last = upcoming[upcoming.length - 1]
  return (
    <>
      <div className="wrap page-head">
        <h1>{ro ? 'Evenimente' : 'Események'}</h1>
      </div>
      <section className="wrap">
        <h2>{ro ? 'Ce urmează' : 'Közelgő események'}</h2>
        {last ? (
          <Until after={none} built={built} until={endsAt(last)}>
            {upcoming.map((e) => (
              <Until built={built} key={e.id} until={endsAt(e)}>
                <NextEvent built={built} e={e} lang={lang} />
              </Until>
            ))}
          </Until>
        ) : (
          none
        )}
        <p>
          {ro
            ? 'În stagiunea 2026–2027 mai vin trei spectacole pe bază de abonament, ale căror date nu sunt încă publicate. '
            : 'A 2026–2027-es évadban még három bérletes előadás várható, amelyek időpontját még nem tették közzé. '}
          <Link href={ROUTES.subscriptions[lang]}>
            {ro ? 'Vezi abonamentele' : 'A bérletekről'}
          </Link>
        </p>
      </section>
      <section className="sec wrap" id={ANCHORS.archive[lang]}>
        <h2>{ro ? 'Arhivă evenimente' : 'Eseményarchívum'}</h2>
        <p className="intro">
          {ro
            ? 'Decembrie 2025 – decembrie 2026. Pentru anii anteriori, vezi '
            : '2025. december – 2026. december. A korábbi évek: '}
          <Ext href={`${OFFICIAL}evenimente.html`} lang={lang}>
            {ro ? 'evenimentele de pe site-ul oficial' : 'a hivatalos oldal eseményei'}
          </Ext>{' '}
          {ro ? 'și ' : 'és '}
          <Link href={PHOTOS[lang]}>{ro ? 'fotografiile din 2016' : 'a 2016-os fényképek'}</Link>.
        </p>
        <Archive lang={lang} years={years} />
      </section>
    </>
  )
}
