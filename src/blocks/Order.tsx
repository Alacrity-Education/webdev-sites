import React from 'react'
import { joined, List } from '@/components/Md'
import { getContact } from '@/data/site'

const MAIL = ['Bună ziua,', '', 'Aș dori o ofertă pentru:', 'Produsul: ', 'Dimensiunile aproximative: ', 'Culoarea: ', 'Localitatea: ', 'Telefon: ', '', 'Mulțumesc.']

/** What to say when asking for an offer. The e-mail opens with these points already written. */
export async function Order({ title, text, list }: { title: string; text: string; list: string[] }) {
  const { email, showrooms } = await getContact()
  const mail = `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(MAIL.join('\r\n'))}`
  return (
    <section className="band tone-pale" id="oferta">
      <div className="wrap">
        <div className="prose">
          <h2>{title}</h2>
          <p>{joined(text)}</p>
          <List items={list} />
          <p className="actions">
            <a className="btn" href={mail}>
              Scrieți un e-mail
            </a>
            {showrooms.map((s) => (
              <a className="btn btn-line" href={s.phones[0]!.href} key={s.id}>
                {s.phones[0]!.label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
