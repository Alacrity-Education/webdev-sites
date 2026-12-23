import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'

/** Phones, e-mail and address, at the end of the front page and on the contact page. */
export async function ContactStrip({ title, tone }: { title: string; tone?: 'pale' }) {
  const c = await getContact()
  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}`} id="contact">
      <div className="wrap stack">
        <h2>{title}</h2>
        <div className="contact">
          <div>
            <h3>Telefon</h3>
            <p>
              Fix și fax: <a className="big" href={c.phone.href}>{c.phone.label}</a>
            </p>
            {c.mobiles.map((m) => (
              <p key={m.href}>
                Mobil: <a className="big" href={m.href}>{m.label}</a>
              </p>
            ))}
          </div>
          <div>
            <h3>E-mail</h3>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          <div>
            <h3>Punct de lucru</h3>
            <p>
              {c.address.map((l) => (
                <span className="line" key={l}>
                  {joined(l)}
                </span>
              ))}
            </p>
            <p>Sunați înainte de vizită.</p>
            <p>
              <A href={c.mapLink}>Căutați adresa pe hartă</A>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const MAIL = ['Bună ziua,', '', 'Aș dori o ofertă pentru:', 'Lucrarea (ferestre, uși, fațadă, wintergarten, altceva): ', 'Material (PVC sau aluminiu): ', 'Profilul, dacă l-am ales: ', 'Dimensiuni în mm (lățime x înălțime): ', 'Deschideri: ', 'Sticla: ', 'Culoarea: ', 'Accesorii (pervaze, rulouri, plase): ', 'Localitatea: ', 'Telefon: ', '', 'Mulțumesc.']

/** What to have ready for an offer; the e-mail opens with these points already written. */
export async function Offer({ title, text, list }: { title: string; text: string; list: string[] }) {
  const c = await getContact()
  const mail = `mailto:${c.email}?subject=${encodeURIComponent('Cerere de ofertă tâmplărie')}&body=${encodeURIComponent(MAIL.join('\r\n'))}`
  return (
    <section className="band" id="oferta">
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
            <A className="btn btn-line" href={c.form}>
              Formularul de cerere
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
  const rows: [string, string][] = [
    ['Denumire', c.name],
    ['Registrul comerțului', c.register],
    ['Cod fiscal', c.vat],
    ['Banca', c.bank],
    ['Cont', c.account],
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
