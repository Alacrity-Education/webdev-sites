import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import type { Contact } from '@/types'

const Phones: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    <p>
      Fix: <a className="big" href={c.phone.href}>{c.phone.label}</a>
    </p>
    <p>
      Mobil: <a className="big" href={c.mobile.href}>{c.mobile.label}</a>
    </p>
    <p>
      <a href={`mailto:${c.email}`}>{c.email}</a>
    </p>
  </>
)
const Hours: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    <p>{c.hours}</p>
    <p className="muted">{c.hoursNote}</p>
  </>
)
const Address: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    <p>
      {c.address.map((l) => (
        <span className="line" key={l}>
          {joined(l)}
        </span>
      ))}
    </p>
    <p>
      <A href={c.mapLink}>Căutați adresa pe hartă</A>
    </p>
  </>
)

/** Phone, hours and address in three columns, at the end of the front page and on the contact page. */
export async function ContactStrip({ title, tone }: { title: string; tone?: 'pale' }) {
  const c = await getContact()
  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}`} id="contact">
      <div className="wrap stack">
        <h2>{title}</h2>
        <div className="contact">
          <div>
            <h3>Telefon și e-mail</h3>
            <Phones c={c} />
          </div>
          <div>
            <h3>Program</h3>
            <Hours c={c} />
          </div>
          <div>
            <h3>Adresa</h3>
            <Address c={c} />
          </div>
        </div>
      </div>
    </section>
  )
}

const MAIL = ['Bună ziua,', '', 'Aș dori o ofertă pentru:', 'Fereastră sau ușă: ', 'Sistemul (One 4, One 6, One 6 Plus): ', 'Dimensiuni în mm (lățime x înălțime): ', 'Deschidere: ', 'Culoare: ', 'Cu montaj (da/nu): ', 'Localitatea: ', 'Telefon: ', '', 'Mulțumesc.']

/** What to have ready for an offer; the e-mail opens with these points already written. */
export async function Offer({ title, text, list, formUrl }: { title: string; text: string; list: string[]; formUrl: string }) {
  const c = await getContact()
  const mail = `mailto:${c.email}?subject=${encodeURIComponent('Cerere de ofertă tâmplărie PVC')}&body=${encodeURIComponent(MAIL.join('\r\n'))}`
  return (
    <section className="band tone-pale" id="oferta">
      <div className="wrap">
        <div className="prose">
          <h2>{title}</h2>
          <p>{joined(text)}</p>
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
          <p className="actions">
            <a className="btn" href={mail}>
              Scrieți un e-mail
            </a>
            <A className="btn btn-line" href={formUrl}>
              Formular de contact
            </A>
          </p>
        </div>
      </div>
    </section>
  )
}

/** Company data for invoices and contracts. */
export async function Company({ title }: { title: string }) {
  const c = await getContact()
  const rows: [string, React.ReactNode][] = [
    ['Denumire', c.name],
    ['Sediul social', joined(c.seat)],
    ['Registrul comerțului', c.register],
    ['Cod fiscal', c.vat],
    ['E-mail pentru facturare', <a href={`mailto:${c.billing}`} key="m">{c.billing}</a>],
  ]
  return (
    <section className="band">
      <div className="wrap stack">
        <h2>{title}</h2>
        <dl className="facts">
          {rows.map(([dt, dd]) => (
            <div key={dt}>
              <dt>{dt}</dt>
              <dd>{dd}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
