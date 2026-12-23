import React from 'react'
import { A, joined, List } from '@/components/Md'
import { getContact } from '@/data/site'

/** Phones, e-mail and address in three short columns. */
export async function ContactStrip({ title }: { title?: string }) {
  const c = await getContact()
  const H = title ? 'h3' : 'h2'
  return (
    <section className="band" id="date-contact">
      <div className="wrap stack">
        {title && <h2>{title}</h2>}
        <div className="contact">
          <div>
            <H>Telefon</H>
            {c.phones.map((p) => (
              <a className="big" href={p.href} key={p.href}>
                {p.label}
              </a>
            ))}
            <p>
              Tel./fax: <a href={c.fax.href}>{c.fax.label}</a>
            </p>
          </div>
          <div>
            <H>E-mail</H>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </div>
          <div>
            <H>Adresa</H>
            <p>
              {c.address.map((l) => (
                <span className="line" key={l}>
                  {joined(l)}
                </span>
              ))}
              <A href={c.mapLink}>Căutați adresa pe hartă</A>
            </p>
            <p>Sunați înainte de a veni.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** What to say when asking for an offer, beside a drawing of the two measures. The e-mail opens with these points written, ready to fill in. */
export async function Offer({ title, text, list, subject, body }: { title: string; text: string; list: string[]; subject: string; body: string[] }) {
  const c = await getContact()
  const mail = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join('\r\n'))}`
  return (
    <section className="band tone-pale" id="oferta">
      <div className="wrap offer">
        <div className="prose">
          <h2>{title}</h2>
          <p>{joined(text)}</p>
          <List items={list} />
          <p className="actions">
            <a className="btn" href={mail}>
              Scrieți un e-mail
            </a>
            <a className="btn btn-line" href={c.phones[0]!.href}>
              {c.phones[0]!.label}
            </a>
          </p>
        </div>
        <svg aria-hidden="true" className="sizes" viewBox="0 0 330 270">
          <rect className="b-frame" height="190" width="230" x="10" y="10" />
          <rect className="b-glass" height="162" width="94" x="24" y="24" />
          <rect className="b-glass" height="162" width="94" x="132" y="24" />
          <path className="b-handle" d="M125 98v20" />
          <path className="b-dim" d="M10 214v12M240 214v12M10 220H240M254 10h12M254 200h12M260 10V200" />
          <text textAnchor="middle" x="125" y="248">
            Lățimea golului
          </text>
          <text textAnchor="middle" transform="translate(286 105) rotate(-90)">
            Înălțimea golului
          </text>
        </svg>
      </div>
    </section>
  )
}
