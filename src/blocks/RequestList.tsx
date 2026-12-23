'use client'

import React, { useState } from 'react'
import { A } from '@/components/Md'
import { empty, setQuantity, toggle, useOfferList } from '@/utilities/offerList'

/** Writes the request as a message; the visitor sends it from their own WhatsApp or e-mail. Nothing is sent from here. */
export const RequestList: React.FC<{ email: string; whatsapp: string }> = ({ email, whatsapp }) => {
  const list = useOfferList()
  const [more, setMore] = useState('')
  const [place, setPlace] = useState('')
  const [when, setWhen] = useState('')
  const [who, setWho] = useState('')
  const [copied, setCopied] = useState('')
  const text = [
    'Bună ziua,',
    '',
    'Doresc o ofertă pentru:',
    ...list.map((l) => `- ${l.name}${l.options ? ` (${l.options})` : ''}: ${l.q.trim()}`),
    ...more.split('\n').filter((l) => l.trim()).map((l) => `- ${l.trim()}`),
    '',
    `Localitatea livrării: ${place.trim()}`,
    `Data dorită pentru livrare: ${when.trim()}`,
    `Nume sau firmă, telefon: ${who.trim()}`,
  ]
  const mail = `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=`
  const body = encodeURIComponent(text.join('\r\n'))
  // Some mail programs cut addresses over about 2000 characters: a long list is copied instead, to be pasted.
  const long = mail.length + body.length > 1900
  const copy = (said: string) =>
    navigator.clipboard.writeText(text.join('\n')).then(
      () => setCopied(said),
      () => setCopied('Lista nu a putut fi copiată.'),
    )
  return (
    <div className="shop-main request">
      <h2>Lista mea</h2>
      {list.length ? (
        <>
          <ul className="request-lines">
            {list.map((l) => (
              <li key={`${l.name}${l.options}`}>
                <p>
                  <strong>{l.name}</strong>
                  {l.options && <span>{l.options}</span>}
                </p>
                <input
                  aria-label={`Dimensiune și cantitate pentru ${l.name}${l.options ? `, ${l.options}` : ''}`}
                  onChange={(e) => setQuantity(l, e.target.value)}
                  placeholder="dimensiune, cantitate"
                  value={l.q}
                />
                <button aria-label={`Scoate din listă: ${l.name}${l.options ? `, ${l.options}` : ''}`} className="remove" onClick={() => toggle(l)} type="button">
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <button className="btn btn-line" onClick={empty} type="button">
            Goliți lista
          </button>
        </>
      ) : (
        <p>
          Lista este goală. <A href="/produse">Alegeți produse</A> sau scrieți mai jos ce vă trebuie.
        </p>
      )}
      <div className="fields">
        <label>
          Alte materiale
          <textarea onChange={(e) => setMore(e.target.value)} rows={3} value={more} />
        </label>
        <label>
          Localitatea livrării
          <input onChange={(e) => setPlace(e.target.value)} value={place} />
        </label>
        <label>
          Data dorită pentru livrare
          <input onChange={(e) => setWhen(e.target.value)} value={when} />
        </label>
        <label>
          Nume sau firmă și telefon
          <input onChange={(e) => setWho(e.target.value)} value={who} />
        </label>
      </div>
      <p className="actions">
        <a className="btn" href={`${whatsapp}?text=${encodeURIComponent(text.join('\n'))}`}>
          Trimiteți pe WhatsApp
        </a>
        <a
          className="btn btn-line"
          href={mail + (long ? encodeURIComponent('[Lipiți aici lista de produse]') : body)}
          onClick={() => long && void copy('Lista a fost copiată. Lipiți-o în e-mail.')}
        >
          Trimiteți pe e-mail
        </a>
        <button className="btn btn-line" onClick={() => void copy('Lista a fost copiată.')} type="button">
          Copiați lista
        </button>
      </p>
      <p aria-live="polite">{copied}</p>
      <p className="muted">Mesajul se deschide completat în aplicația dumneavoastră; îl verificați și îl trimiteți de acolo.</p>
    </div>
  )
}
