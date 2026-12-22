import Link from 'next/link'
import React from 'react'
import { EventCard } from '../components/EventCard'
import { Pic } from '../components/Pic'
import { Until } from '../components/Status'
import { endsAt, getEvents, getPhoto } from '../content'
import {
  BOOKING, eventPath, fmtDate, fmtHour, MAP, PHONE, ROUTES, VENUES, type Lang,
} from '../i18n'
import { CLUBS, HOURS, SHOWS } from './copy'

export async function HomePage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const built = Date.now()
  const events = await getEvents()
  const next = events.filter((e) => endsAt(e) > built && !e.status).pop()
  const wall = events.filter((e) => e !== next && e.poster && !e.status && e.sessions[0]!.at.startsWith('2026')).slice(0, 8)
  const [facade, hall, seats, boxes, balcony, yard] = await Promise.all([1, 2, 3, 4, 6, 9].map(getPhoto))

  const general = (
    <>
      <h1 className="hero-title">
        {ro ? 'Teatru, muzică și film la Carei' : 'Színház, zene és film Nagykárolyban'}
      </h1>
      <p className="hero-lead">
        {ro
          ? 'Următorul eveniment se anunță în curând. Până atunci, vezi ce s-a jucat și abonamentele stagiunii 2026–2027.'
          : 'A következő eseményt hamarosan meghirdetjük. Addig is böngésszen a korábbi műsorok és a 2026–2027-es évad bérletei között.'}
      </p>
      <p className="actions">
        <Link className="btn" href={ROUTES.program[lang]}>
          {ro ? 'Vezi programul' : 'A műsor megtekintése'}
        </Link>
      </p>
    </>
  )

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            {next ? (
              <Until after={general} built={built} until={endsAt(next)}>
                <p className="hero-when">
                  {fmtDate(next.sessions[0]!.at, lang)}, {fmtHour(next.sessions[0]!.at, lang)}
                </p>
                <h1 className="hero-title">{next.title[lang]}</h1>
                {next.sub && <p className="hero-sub">{next.sub[lang]}</p>}
                <p className="hero-lead">{next.lead[lang]}</p>
                <p className="hero-facts">
                  {VENUES[next.venue]![lang]}
                  {next.price && (
                    <>
                      <br />
                      {ro ? 'Bilet: ' : 'Jegyár: '}
                      {next.price[lang]}
                    </>
                  )}
                </p>
                <p className="actions">
                  <Link className="btn" href={eventPath(next.slug)[lang]}>
                    {ro ? 'Detalii și bilete' : 'Részletek és jegyek'}
                  </Link>
                  <Link className="btn btn-line" href={ROUTES.program[lang]}>
                    {ro ? 'Tot programul' : 'Teljes műsor'}
                  </Link>
                </p>
              </Until>
            ) : (
              general
            )}
          </div>
          <div className="pinwheel">
            <Pic className="petal petal-tl" eager lang={lang} photo={facade!} sizes="(min-width:900px) 320px, 45vw" />
            <Pic className="petal petal-tr" eager lang={lang} photo={seats!} sizes="(min-width:900px) 480px, 68vw" />
            <Pic className="petal petal-bl" eager lang={lang} photo={boxes!} sizes="(min-width:900px) 420px, 60vw" />
            <Pic className="petal petal-br" eager lang={lang} photo={hall!} sizes="(min-width:900px) 480px, 68vw" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap season">
          <div>
            <h2>{ro ? 'Trei spectacole, un abonament' : 'Három előadás, egy bérlet'}</h2>
            <p className="intro">
              {ro
                ? 'Trupa „Mihai Raicu” a Teatrului de Nord Satu Mare joacă la Carei în stagiunea 2026–2027. Abonamentele costă între 75 și 150 de lei și se cumpără de la biroul Centrului Cultural.'
                : 'A szatmárnémeti Északi Színház „Mihai Raicu” Társulata a 2026–2027-es évadban Nagykárolyban is játszik. A bérletek 75 és 150 lej közötti áron a Művelődési Központ irodájában kaphatók.'}
            </p>
            <Link className="btn btn-dark" href={ROUTES.subscriptions[lang]}>
              {ro ? 'Prețuri și abonamente' : 'Árak és bérletek'}
            </Link>
          </div>
          <ol className="shows">
            {SHOWS.map((s) => (
              <li key={s.title}>
                <span className="show-title" lang={s.title === 'Clean Hands' ? 'en' : 'ro'}>
                  {s.title}
                </span>
                <span>
                  {s.by[lang]}, {ro ? 'regia' : 'rendező:'} {s.dir}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec-wall">
        <div className="wrap">
          <div className="sec-head">
            <h2>{ro ? 'Pe afiș în 2026' : '2026 plakátjai'}</h2>
            <Link className="more" href={ROUTES.program[lang]}>
              {ro ? 'Toate evenimentele' : 'Minden esemény'}
            </Link>
          </div>
          <div className="wall">
            {wall.map((e) => (
              <EventCard built={built} e={e} key={e.id} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-clubs">
        <div className="wrap clubs-home">
          <div>
            <h2>{ro ? 'Cercuri gratuite pentru tineri' : 'Ingyenes szakkörök fiataloknak'}</h2>
            <p className="intro">
              {ro
                ? 'Teatru în română și în maghiară, muzică, dans modern și dansuri populare românești, maghiare și germane. Înscrierile se fac la sediu.'
                : 'Színjátszás románul és magyarul, zene, modern tánc, valamint román, magyar és német néptánc. Jelentkezni a központ székhelyén lehet.'}
            </p>
            <Link className="btn btn-dark" href={ROUTES.clubs[lang]}>
              {ro ? 'Vezi cercurile' : 'A szakkörök'}
            </Link>
          </div>
          <ul className="club-names">
            {CLUBS.map((c) => (
              <li className={`tone-${c.tone}`} key={c.name.ro}>
                {c.name[lang]}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="house">
        <Pic className="house-img" lang={lang} photo={balcony!} />
        <div className="house-text">
          <h2>{ro ? 'O sală din 1907' : 'Színházterem 1907-ből'}</h2>
          <p>
            {ro
              ? 'Teatrul Municipal a fost ridicat după planurile arhitectului Kopecsek György, cu 200 de locuri și 26 de loje. A fost teatru, apoi și cinematograf, iar din septembrie 2008 a stat închis. Astăzi primește din nou public.'
              : 'A Városi Színház Kopecsek György építész tervei alapján épült, 200 ülőhellyel és 26 páhollyal. Volt színház, majd mozi is, 2008 szeptemberében pedig bezárták. Ma ismét közönséget fogad.'}
          </p>
          <Link className="btn" href={ROUTES.theatre[lang]}>
            {ro ? 'Povestea teatrului' : 'A színház története'}
          </Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap visit">
          <Pic className="visit-img" lang={lang} photo={yard!} />
          <div className="visit-grid">
            <h2>{ro ? 'Ne găsești pe Iuliu Maniu, la 12–14' : 'A Iuliu Maniu utca 12–14. szám alatt'}</h2>
            <div>
              <h3>{ro ? 'Biroul de bilete' : 'Jegyiroda'}</h3>
              <p>
                {HOURS[lang]}
                <br />
                {ro ? 'la etaj' : 'az emeleten'}
              </p>
              <p>
                <a href={PHONE.href}>{PHONE.label}</a>
                <br />
                {ro ? 'grupuri: ' : 'csoportok: '}
                <a href={BOOKING.href}>{BOOKING.label}</a>
              </p>
            </div>
            <div>
              <h3>{ro ? 'Cum ajungi' : 'Megközelítés'}</h3>
              <p>
                {ro
                  ? 'Teatrul Municipal și clădirea centrului formează același ansamblu.'
                  : 'A Városi Színház és a központ épülete egyetlen együttest alkot.'}
              </p>
              <p>
                <a href={MAP}>{ro ? 'Deschide harta' : 'Térkép megnyitása'}</a>
                <br />
                <Link href={ROUTES.contact[lang]}>{ro ? 'Toate datele de contact' : 'Minden elérhetőség'}</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
