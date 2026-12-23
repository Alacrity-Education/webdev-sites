'use client'

import React, { useState } from 'react'
import { empty, useOfferList } from '@/utilities/offerList'

/** Appears at the bottom of the screen once a product is ticked, on every page. */
export function OfferBar({ email }: { email: string }) {
  const list = useOfferList()
  const [copied, setCopied] = useState('')
  if (!list.length) return null
  const copy = (said: string) =>
    navigator.clipboard.writeText(text).then(
      () => setCopied(said),
      () => setCopied('Lista nu a putut fi copiată.'),
    )
  const text = [
    'Bună ziua,',
    '',
    'Vă rog să îmi faceți o ofertă pentru:',
    ...list.map((n) => `- ${n}; dimensiune: ; cantitate: `),
    '',
    'Locul livrării: ',
    'Telefonul meu: ',
  ].join('\r\n')
  const mail = (body: string) => `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(body)}`
  // Some mail programs cut or refuse addresses over about 2000 characters: a long list is copied instead, to be pasted.
  const long = mail(text).length > 1900
  return (
    <aside aria-label="Lista pentru ofertă" className="offer-bar">
      <div className="wrap">
        <details>
          <summary>
            Lista pentru ofertă: <strong>{list.length === 1 ? 'un produs' : `${list.length}${list.length % 100 >= 20 ? ' de' : ''} produse`}</strong>
          </summary>
          <ul className="bullets">
            {list.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </details>
        <p className="actions">
          <a
            className="btn"
            href={mail(long ? '[Lipiți aici lista de produse]' : text)}
            onClick={() => long && void copy('Lista a fost copiată. Lipiți-o în e-mail.')}
          >
            Trimiteți pe e-mail
          </a>
          <button
            className="btn btn-line"
            onClick={() => void copy('Lista a fost copiată.')}
            type="button"
          >
            Copiați lista
          </button>
          <button className="btn btn-line" onClick={empty} type="button">
            Goliți lista
          </button>
        </p>
        <p aria-live="polite" className="offer-said">
          {copied}
        </p>
      </div>
    </aside>
  )
}
