import Link from 'next/link'
import React from 'react'
import { EventCard } from '../components/EventCard'
import { Ext } from '../components/Ext'
import { Hero } from '../components/Hero'
import { NextEvent } from '../components/NextEvent'
import { Pic } from '../components/Pic'
import { Until } from '../components/Status'
import { endsAt, getEvents, getPhoto } from '../content'
import { BOOKING, MAP, PHONE, ROUTES, type Lang } from '../i18n'
import { ARCHIVE } from '../nav'
import { ClubNames, Shows } from './parts'
import { HOURS } from './copy'

export async function HomePage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const built = Date.now()
  const events = await getEvents()
  const next = events.filter((e) => endsAt(e) > built && !e.status).pop()
  const recent = events.filter((e) => endsAt(e) <= built && !e.status).slice(0, 8)
  const [hall, balcony, yard] = await Promise.all([2, 6, 9].map(getPhoto))
  const none = (
    <p className="intro">
      {ro
        ? 'Următorul eveniment se anunță în curând. Până atunci, vezi ce s-a jucat și abonamentele stagiunii 2026–2027.'
        : 'A következő eseményt hamarosan meghirdetjük. Addig is böngésszen a korábbi műsorok és a 2026–2027-es évad bérletei között.'}
    </p>
  )

  return (
    <>
      <Hero
        lang={lang}
        photo={hall!}
        title={ro ? 'Teatru, muzică și film la Carei' : 'Színház, zene és film Nagykárolyban'}
      >
        <Link className="btn" href={ROUTES.program[lang]}>
          {ro ? 'Vezi evenimentele' : 'Események'}
        </Link>
      </Hero>

      <section className="sec wrap">
        <h2>{ro ? 'Ce urmează' : 'Közelgő események'}</h2>
        {next ? (
          <Until after={none} built={built} until={endsAt(next)}>
            <NextEvent built={built} e={next} lang={lang} />
          </Until>
        ) : (
          none
        )}
      </section>

      <section className="sec tint">
        <div className="wrap">
          <h2>{ro ? 'Trei spectacole, un abonament' : 'Három előadás, egy bérlet'}</h2>
          <p className="intro">
            {ro
              ? 'Trupa „Mihai Raicu” a Teatrului de Nord Satu Mare joacă la Carei în stagiunea 2026–2027. Abonamentele costă între 75 și 150 de lei și se cumpără de la biroul Centrului Cultural.'
              : 'A szatmárnémeti Északi Színház „Mihai Raicu” Társulata a 2026–2027-es évadban Nagykárolyban is játszik. A bérletek 75 és 150 lej közötti áron a Művelődési Központ irodájában kaphatók.'}
          </p>
          <Shows lang={lang} />
          <Link className="btn" href={ROUTES.subscriptions[lang]}>
            {ro ? 'Prețuri și abonamente' : 'Árak és bérletek'}
          </Link>
        </div>
      </section>

      <section className="sec wrap">
        <h2>{ro ? 'Evenimente recente' : 'Legutóbbi események'}</h2>
        <div className="cards">
          {recent.map((e) => (
            <EventCard built={built} e={e} key={e.id} lang={lang} />
          ))}
        </div>
        <Link className="btn" href={ARCHIVE[lang]}>
          {ro ? 'Arhivă evenimente' : 'Eseményarchívum'}
        </Link>
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <div>
            <h2>{ro ? 'Cercuri pentru tineri' : 'Szakkörök fiataloknak'}</h2>
            <p>
              {ro
                ? 'Teatru în română și în maghiară, muzică, dans modern și dansuri populare românești, maghiare și germane, anunțate ca gratuite pe afișul centrului. Pentru chitară, taxa nu este precizată. Înscrierile se fac la sediu.'
                : 'Színjátszás románul és magyarul, zene, modern tánc, valamint román, magyar és német néptánc: ezek a központ plakátja szerint ingyenesek. A gitárkör díjáról nincs adat. Jelentkezni a központ székhelyén lehet.'}
            </p>
            <Link className="btn" href={ROUTES.clubs[lang]}>
              {ro ? 'Vezi cercurile' : 'A szakkörök'}
            </Link>
          </div>
          <ClubNames lang={lang} />
        </div>
      </section>

      <section className="sec wrap split">
        <div>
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
        <Pic
          className="photo"
          lang={lang}
          photo={balcony!}
          sizes="(min-width:861px) 600px, 100vw"
        />
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <div>
            <h2>
              {ro ? 'Ne găsești pe Iuliu Maniu, la 12–14' : 'A Iuliu Maniu utca 12–14. szám alatt'}
            </h2>
            <p>
              {ro
                ? 'Teatrul Municipal și clădirea centrului formează același ansamblu.'
                : 'A Városi Színház és a központ épülete egyetlen együttest alkot.'}{' '}
              <Ext href={MAP} lang={lang}>
                {ro ? 'Deschide harta' : 'Térkép megnyitása'}
              </Ext>
            </p>
            <p>
              <strong>{ro ? 'Biroul de bilete, la etaj: ' : 'Jegyiroda, az emeleten: '}</strong>
              {HOURS[lang]}
              <br />
              <a href={PHONE.href}>{PHONE.label}</a>
              {ro ? ', grupuri: ' : ', csoportok: '}
              <a href={BOOKING.href}>{BOOKING.label}</a>
            </p>
            <Link className="btn" href={ROUTES.contact[lang]}>
              {ro ? 'Toate datele de contact' : 'Minden elérhetőség'}
            </Link>
          </div>
          <Pic className="photo" lang={lang} photo={yard!} />
        </div>
      </section>
    </>
  )
}
