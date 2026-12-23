import React from 'react'
import { A, Buttons, Paragraphs } from '@/components/Md'
import { getCompany } from '@/data/site'
import type { Action } from '@/types'

type Aside = { title: string; body: string[]; list: string[]; actions?: Action[] }

export async function ContactDetails({ map, form, aside }: { map: string; form: string; aside: Aside }) {
  const c = await getCompany()
  return (
    <div className="wrap contact last">
      <dl className="contact-list">
        <div>
          <dt>Telefon</dt>
          {c.phones.map((p) => (
            <dd className="big" key={p.href}>
              <a href={p.href}>{p.label}</a>
            </dd>
          ))}
        </div>
        <div>
          <dt>E-mail</dt>
          {c.emails.map((e) => (
            <dd key={e}>
              <a href={`mailto:${e}`}>{e}</a>
            </dd>
          ))}
          <dd>
            <A href={form}>Formularul de contact</A>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>{c.street}</dd>
          <dd>{c.city}, România</dd>
          <dd>
            <A href={map}>Căutați adresa în Google Maps</A>
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>
            <span className="todo">de completat</span>
          </dd>
        </div>
        <div>
          <dt>Firmă</dt>
          <dd>{c.legalName}</dd>
          <dd>
            CUI: <span className="todo">de completat</span>
          </dd>
        </div>
      </dl>
      <div className="aside">
        <div className="stack">
          <h2>{aside.title}</h2>
          <Paragraphs text={aside.body} />
          <ul className="bullets">
            {aside.list.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <Buttons actions={aside.actions} />
        </div>
      </div>
    </div>
  )
}
