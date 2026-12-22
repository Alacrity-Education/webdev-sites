import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import type { Contact } from '@/types'

const Address: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    {c.address.map((l) => (
      <span className="line" key={l}>
        {joined(l)}
      </span>
    ))}
    <A href={c.mapLink}>Căutați adresa pe hartă</A>
  </p>
)
const Sales: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    {c.sales.phones.map((p) => (
      <a className="big" href={p.href} key={p.href}>
        {p.label}
      </a>
    ))}
    <a href={`mailto:${c.sales.email}`}>{c.sales.email}</a>
  </>
)
const Office: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    <a className="big" href={c.office.phone.href}>
      {c.office.phone.label}
    </a>
    <a href={`mailto:${c.office.email}`}>{c.office.email}</a>
  </>
)

/** Three short columns at the end of the front page. */
export async function ContactStrip({ title }: { title: string }) {
  const c = await getContact()
  return (
    <section className="band" id="contact">
      <div className="wrap stack">
        <h2>{title}</h2>
        <div className="contact">
          <div>
            <h3>Vânzări</h3>
            <Sales c={c} />
          </div>
          <div>
            <h3>Administrativ și contabilitate</h3>
            <Office c={c} />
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

const MAIL = ['Bună ziua,', '', 'Aș dori o ofertă pentru:', 'Modelul (codul de pe site): ', 'Culoarea: ', 'Dimensiunile golului din perete: ', 'Deschidere pe stânga sau pe dreapta: ', 'Județul: ', 'Telefon: ', '', 'Mulțumesc.']

/** Departments, what to have ready before calling, and the company's data. */
export async function ContactPage({ formUrl, ask }: { formUrl: string; ask: string[] }) {
  const c = await getContact()
  const mail = `mailto:${c.sales.email}?subject=${encodeURIComponent('Cerere de ofertă uși Kastilio')}&body=${encodeURIComponent(MAIL.join('\r\n'))}`
  return (
    <>
      <section className="band">
        <div className="wrap contact">
          <div>
            <h2>Vânzări</h2>
            <Sales c={c} />
          </div>
          <div>
            <h2>Administrativ și contabilitate</h2>
            <Office c={c} />
          </div>
          <div>
            <h2>Adresa</h2>
            <Address c={c} />
          </div>
        </div>
      </section>
      <section className="band tone-straw" id="oferta">
        <div className="wrap prose-wrap">
          <div className="prose">
            <h2>Cereți o ofertă</h2>
            <p>Firma nu publică prețuri. Când sunați sau scrieți, spuneți de la început:</p>
            <ul className="bullets">
              {ask.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
            <p className="actions">
              <a className="btn" href={mail}>
                Scrieți un e-mail
              </a>
              <A className="btn btn-line" href={formUrl}>
                Formularul de pe site-ul oficial
              </A>
            </p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap stack">
          <h2>Datele firmei</h2>
          <dl className="facts">
            <div>
              <dt>Denumire</dt>
              <dd>{c.name}</dd>
            </div>
            <div>
              <dt>Registrul comerțului</dt>
              <dd>{c.register}</dd>
            </div>
            <div>
              <dt>Cod fiscal</dt>
              <dd>{c.vat}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  )
}
