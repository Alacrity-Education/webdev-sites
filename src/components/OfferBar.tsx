'use client'

import React, { useState } from 'react'
import { empty, useOfferList } from '@/utilities/offerList'

/** Appears at the bottom of the screen once a product is ticked, on every page. */
export function OfferBar({ email }: { email: string }) {
  const list = useOfferList()
  const [copied, setCopied] = useState('')
  if (!list.length) return null
  const text = [
    'Bună ziua,',
    '',
    'Vă rog să îmi faceți o ofertă pentru:',
    ...list.map((n) => `- ${n}; dimensiune: ; cantitate: `),
    '',
    'Locul livrării: ',
    'Telefonul meu: ',
  ].join('\r\n')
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
          <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(text)}`}>
            Trimiteți pe e-mail
          </a>
          <button
            className="btn btn-line"
            onClick={() =>
              navigator.clipboard.writeText(text).then(
                () => setCopied('Lista a fost copiată.'),
                () => setCopied('Lista nu a putut fi copiată.'),
              )
            }
            type="button"
          >
            Copiați lista
          </button>
          <button className="btn btn-line" onClick={empty} type="button">
            Goliți
          </button>
        </p>
        <p aria-live="polite" className="offer-said">
          {copied}
        </p>
      </div>
    </aside>
  )
}
