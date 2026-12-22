import React from 'react'
import { Pic } from '../components/Pic'
import { getPhoto } from '../content'
import { BOOKING, EMAIL, MAP, OFFICIAL, PHONE, SITE_NAME, type Lang } from '../i18n'
import { HOURS, HOURS_NOTE } from './copy'

export async function ContactPage({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const [yard, facade] = await Promise.all([getPhoto(9), getPhoto(1)])
  return (
    <>
      <div className="wrap page-head">
        <h1>{ro ? 'Contact și vizită' : 'Kapcsolat és látogatás'}</h1>
      </div>
      <div className="wrap contact">
        <div className="contact-main">
          <a className="contact-phone" href={PHONE.href}>
            {PHONE.label}
          </a>
          <a className="contact-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <address>
            {SITE_NAME[lang]}
            <br />
            {ro ? 'Strada Iuliu Maniu nr. 12–14, Carei, județul Satu Mare' : 'Nagykároly, Iuliu Maniu utca 12–14. szám, Szatmár megye'}
          </address>
          <a className="btn btn-dark" href={MAP}>
            {ro ? 'Deschide în OpenStreetMap' : 'Megnyitás az OpenStreetMapen'}
          </a>
        </div>
        <Pic className="facade" eager lang={lang} photo={facade} sizes="(min-width:900px) 480px, 100vw" />
      </div>
      <section className="wrap info">
        <div>
          <h2>{ro ? 'Bilete' : 'Jegyek'}</h2>
          <p>
            {ro ? 'Biroul Centrului Cultural, la etaj: ' : 'A Művelődési Központ irodája, az emeleten: '}
            <strong>{HOURS[lang]}</strong>.
          </p>
          <p className="small">{HOURS_NOTE[lang]}</p>
          <p>
            {ro
              ? 'La unele spectacole se vând bilete și la intrare, de obicei cu 30 de minute înainte. Verifică anunțul spectacolului sau sună la birou.'
              : 'Egyes előadásokra a helyszínen is árulnak jegyet, általában 30 perccel a kezdés előtt. Nézze meg az előadás közleményét, vagy telefonáljon az irodába.'}
          </p>
        </div>
        <div>
          <h2>{ro ? 'Grupuri de elevi' : 'Diákcsoportok'}</h2>
          <p>
            {ro ? 'Cadrele didactice se programează din timp la ' : 'A pedagógusok előre jelentkeznek be a következő számon: '}
            <a href={BOOKING.href}>{BOOKING.label}</a>
            {ro ? ', ca să nu se depășească locurile din sală.' : ', hogy a terem befogadóképességét ne lépjék túl.'}
          </p>
        </div>
        <div>
          <h2>{ro ? 'Unde au loc evenimentele' : 'Helyszínek'}</h2>
          <ul>
            <li>{ro ? 'Teatrul Municipal Carei' : 'Nagykárolyi Városi Színház'}</li>
            <li>{ro ? 'Sala Deák Endre, în clădirea centrului' : 'Deák Endre terem, a központ épületében'}</li>
            <li>{ro ? 'Castelul Károlyi, la unele concerte' : 'Károlyi-kastély, egyes koncerteken'}</li>
          </ul>
        </div>
        <div>
          <h2>{ro ? 'Mesaje' : 'Üzenetek'}</h2>
          <p>
            {ro ? 'Scrie pe e-mail sau folosește ' : 'Írjon e-mailt, vagy használja '}
            <a href={`${OFFICIAL}contact.html`}>
              {ro ? 'formularul de pe site-ul oficial' : 'a hivatalos oldal űrlapját'}
            </a>
            .
          </p>
          <p className="todo">
            <strong>{ro ? 'De completat:' : 'Kiegészítendő:'}</strong>{' '}
            {ro
              ? 'adresele paginilor de socializare, parcarea și accesul pentru persoane cu dizabilități.'
              : 'a közösségi oldalak címe, a parkolás és az akadálymentes megközelítés.'}
          </p>
        </div>
      </section>
      <div className="wrap end-img">
        <Pic lang={lang} photo={yard} />
      </div>
    </>
  )
}
