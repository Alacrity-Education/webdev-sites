import React from 'react'
import { A, Buttons, joined, List } from '@/components/Md'
import { getContact } from '@/data/site'

/** What to say when asking for an offer. The e-mail opens with these points already written. */
export async function Offer({ title, text, list, note, subject, body, form }: { title: string; text: string; list: string[]; note: string; subject: string; body: string[]; form: { label: string; href: string } }) {
  const { email, places } = await getContact()
  const mail = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join('\r\n'))}`
  const rooms = places.slice(1)
  return (
    <section className="band tone-pale" id="oferta">
      <div className="wrap offer">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <p>{joined(text)}</p>
          <List items={list} />
          <p>{joined(note)}</p>
        </div>
        <div className="ways">
          {rooms.map((p) => (
            <p key={p.name}>
              {p.name}
              <a className="big-tel" href={p.phones[0]!.href}>
                {p.phones[0]!.label}
              </a>
            </p>
          ))}
          <Buttons actions={[{ label: 'Scrieți un e-mail', href: mail }]} />
          <p>
            <A href={form.href}>{form.label}</A>
          </p>
        </div>
      </div>
    </section>
  )
}
