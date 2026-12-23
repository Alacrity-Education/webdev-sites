import { EMAIL_GROUPS, FACEBOOK, MAP, OFFICE, PHONES, SEAT, VISIT } from '@content/company'
import { Actions, Mail, PageHead, Tel } from '@/components/Bits'
import { T, type Lang } from '@/lib/i18n'

const C = {
  hu: {
    title: 'Elérhetőség',
    lead: 'Autóbuszbérlés, jegy- és bérletvásárlás az alábbi címen.',
    office: 'Iroda',
    map: 'A cím keresése a Google Térképen',
    phones: 'Telefon',
    email: 'E-mail',
    general: 'Autóbuszbérlés, járatok',
    groups: 'Csoportszervezés',
    seat: 'Székhely',
    data: 'Cégadatok',
    missing: 'Kiegészítendő: adószám (CUI) és cégjegyzékszám.',
    hour: 'óra',
  },
  ro: {
    title: 'Contact',
    lead: 'Închiriere autobuze, cumpărare bilet de călătorie și abonament la adresa de mai jos.',
    office: 'Birou',
    map: 'Căutați adresa în Google Maps',
    phones: 'Telefon',
    email: 'E-mail',
    general: 'Închirieri și curse',
    groups: 'Organizare grupuri',
    seat: 'Sediu',
    data: 'Datele firmei',
    missing: 'De completat: CUI și numărul din registrul comerțului.',
    hour: 'h',
  },
} as const

export function Contact({ lang }: { lang: Lang }) {
  const c = C[lang]
  const ext = <><span aria-hidden="true"> ↗</span><span className="sr"> ({T[lang].menu.external})</span></>
  return (
    <>
      <PageHead title={c.title}><p className="lead">{c.lead}</p></PageHead>
      <div className="wrap contact">
        <section className="contact-main">
          <h2>{c.phones}</h2>
          <ul className="phones">
            {PHONES.map((p) => (
              <li key={p.n}><Tel phone={p} /> <span>{p.kind[lang]}, <span className="nowrap">{p.hours} {c.hour}</span></span></li>
            ))}
          </ul>
          <Actions lang={lang} />
        </section>
        <section>
          <h2>{c.office}</h2>
          <address>{OFFICE[lang].street}<br />({OFFICE[lang].hint})<br />{OFFICE[lang].town}<br />{OFFICE[lang].county}</address>
          <p>{VISIT[lang]}</p>
          <p><a href={MAP}>{c.map}{ext}</a></p>
        </section>
        <section>
          <h2>{c.email}</h2>
          <p>{c.general}<br /><Mail /></p>
          <p>{c.groups}<br /><Mail to={EMAIL_GROUPS} /></p>
          <p><a href={FACEBOOK}>Facebook{ext}</a></p>
        </section>
        <section>
          <h2>{c.seat}</h2>
          <address>Favorit Trans SRL<br />{SEAT[lang].street}<br />{SEAT[lang].town}<br />{SEAT[lang].county}</address>
        </section>
        <section>
          <h2>{c.data}</h2>
          <p className="gap">{c.missing}</p>
        </section>
      </div>
    </>
  )
}
