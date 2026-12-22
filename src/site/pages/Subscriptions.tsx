import Link from 'next/link'
import React from 'react'
import { Pic } from '../components/Pic'
import { getPhoto } from '../content'
import { BOOKING, eventPath, PHONE, ROUTES, type Lang } from '../i18n'
import { HOURS, HOURS_NOTE, PRICES, SHOWS } from './copy'

export async function SubscriptionsPage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const poster = await getPhoto(16)
  return (
    <>
      <div className="wrap page-head">
        <h1>{ro ? 'Abonamente 2026–2027' : 'Bérletek 2026–2027'}</h1>
        <p className="intro">
          {ro
            ? 'Trei spectacole ale Trupei „Mihai Raicu” a Teatrului de Nord Satu Mare, toate la Teatrul Municipal Carei.'
            : 'A szatmárnémeti Északi Színház „Mihai Raicu” Társulatának három román nyelvű előadása, mindhárom a Nagykárolyi Városi Színházban.'}
        </p>
      </div>
      <div className="wrap subs">
        <section>
          <h2>{ro ? 'Cât costă trei spectacole' : 'Három előadás ára'}</h2>
          <table className="prices">
            <thead className="sr">
              <tr>
                <th scope="col">{ro ? 'Categorie' : 'Kategória'}</th>
                <th scope="col">{ro ? 'Preț' : 'Ár'}</th>
              </tr>
            </thead>
            <tbody>
              {PRICES.map((p) => (
                <tr key={p.price}>
                  <th scope="row">{p.who[lang]}</th>
                  <td>
                    {p.price} {ro ? 'lei' : 'lej'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <h2>{ro ? 'Spectacolele' : 'Az előadások'}</h2>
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
          <p className="todo">
            <strong>{ro ? 'De completat:' : 'Kiegészítendő:'}</strong>{' '}
            {ro ? 'datele celor trei spectacole, încă nepublicate.' : 'a három előadás időpontja, amelyet még nem tettek közzé.'}
          </p>
        </section>
        <aside className="subs-side">
          <Pic lang={lang} photo={poster} />
          <h2>{ro ? 'De unde le cumperi' : 'Hol kaphatók'}</h2>
          <p>
            {ro ? 'De la biroul Centrului Cultural Carei, strada Iuliu Maniu nr. 12–14, la etaj.' : 'A Nagykárolyi Művelődési Központ irodájában, Iuliu Maniu utca 12–14., az emeleten.'}
          </p>
          <p>
            <strong>{HOURS[lang]}</strong>
          </p>
          <p className="small">{HOURS_NOTE[lang]}</p>
          <p>
            {ro ? 'Telefon: ' : 'Telefon: '}
            <a href={PHONE.href}>{PHONE.label}</a>
          </p>
          <p>
            {ro ? 'Grupurile de elevi se programează din timp, la ' : 'A diákcsoportoknak előre be kell jelentkezniük: '}
            <a href={BOOKING.href}>{BOOKING.label}</a>.
          </p>
        </aside>
      </div>
      <section className="wrap past-subs">
        <h2>{ro ? 'Abonamente din stagiunea trecută' : 'A tavalyi évad bérletei'}</h2>
        <p className="intro">
          {ro
            ? 'În 2025–2026 au existat și abonamente în limba maghiară. Ofertele în maghiară pentru stagiunea nouă nu sunt încă publicate.'
            : 'A 2025–2026-os évadban magyar nyelvű bérletek is voltak. Az új évad magyar nyelvű ajánlatait még nem tették közzé.'}
        </p>
        <ul className="rows">
          <li>
            <strong>{ro ? 'Harag György, Satu Mare' : 'Harag György Társulat, Szatmárnémeti'}</strong>
            <span>
              {ro ? 'Abonamentele Bródy, Nádai și Jászi Alice; 150 de lei pentru trei spectacole (Bródy). ' : 'Bródy-, Nádai- és Jászi Alice-bérlet; 150 lej három előadásra (Bródy). '}
              <Link href={eventPath('sufleurul-sopro')[lang]}>{ro ? 'Primul spectacol' : 'Az első előadás'}</Link>
            </span>
          </li>
          <li>
            <strong>{ro ? 'Szigligeti, Oradea' : 'Szigligeti Színház, Nagyvárad'}</strong>
            <span>
              {ro ? 'Abonament pentru adulți, 120 de lei pentru trei spectacole. ' : 'Felnőttbérlet, 120 lej három előadásra. '}
              <Link href={eventPath('regina-frumusetii-din-leenane')[lang]}>{ro ? 'Primul spectacol' : 'Az első előadás'}</Link>
            </span>
          </li>
          <li>
            <strong>{ro ? 'Brighella, Satu Mare' : 'Brighella Társulat, Szatmárnémeti'}</strong>
            <span>
              {ro ? 'Teatru de păpuși pentru preșcolari și clasele primare, 65 de lei pentru trei spectacole. ' : 'Bábelőadások óvodásoknak és kisiskolásoknak, 65 lej három előadásra. '}
              <Link href={eventPath('cokmok-spiridusul-bosumflat-din-dulap')[lang]}>{ro ? 'Primul spectacol' : 'Az első előadás'}</Link>
            </span>
          </li>
        </ul>
        <p>
          <Link href={ROUTES.program[lang]}>{ro ? 'Vezi tot programul' : 'A teljes műsor'}</Link>
        </p>
      </section>
    </>
  )
}
