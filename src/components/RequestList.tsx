'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { clear, type Line, remove, setQty, useRequest } from './request'

const EMAIL = 'contact@tunef.ro'
const text = (lines: Line[], photos: boolean) =>
  ['Bună ziua,', '', 'Vă rog să îmi trimiteți oferta pentru:', ...lines.map((l) => `- ${l.label}: ${l.qty} buc.${photos ? ` (${l.photo})` : ''}`), '', 'Culori și dimensiuni dorite:', 'Firma:', 'Localitatea:', 'Telefon:', ''].join('\n')
// Some mail programs cut addresses longer than about 2000 characters: long lists go without the photo links.
const mailto = (lines: Line[]) => {
  const url = (photos: boolean) => `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(text(lines, photos).replace(/\n/g, '\r\n'))}`
  return url(true).length < 1900 ? url(true) : url(false)
}

/** The chosen models with quantities. Nothing is sent from here: the button opens the visitor's own mail program. */
export const RequestList: React.FC = () => {
  const lines = useRequest()
  const [copied, setCopied] = useState('')
  if (!lines.length)
    return (
      <div className="request">
        <p>Lista este goală. Apăsați „Adaugă în cerere” la modelele care vă interesează și le găsiți aici, gata de trimis pe e-mail.</p>
        <p className="actions">
          <Link className="btn" href="/sicrie">
            Sicrie
          </Link>
          <Link className="btn btn-line" href="/#produse">
            Toate produsele
          </Link>
        </p>
      </div>
    )
  return (
    <div className="request">
      <ul className="request-lines">
        {lines.map((l) => (
          <li key={l.id}>
            <span className="request-name">{l.label}</span>
            <label>
              <span className="sr">Cantitate, {l.label}</span>
              <input
                defaultValue={l.qty}
                inputMode="numeric"
                max={9999}
                min={1}
                onBlur={(e) => (e.target.value = String(l.qty))}
                onChange={(e) => {
                  const n = Math.floor(Number(e.target.value))
                  if (n >= 1 && n <= 9999) setQty(l.id, n)
                }}
                type="number"
              />{' '}
              buc.
            </label>
            <button aria-label={`Scoate ${l.label}`} onClick={() => remove(l.id)} type="button">
              Scoate
            </button>
          </li>
        ))}
      </ul>
      <p className="actions">
        <a className="btn" href={mailto(lines)}>
          Trimiteți pe e-mail
        </a>
        <button
          className="btn btn-line"
          onClick={() =>
            navigator.clipboard.writeText(text(lines, true)).then(
              () => setCopied('Lista a fost copiată.'),
              () => setCopied('Lista nu a putut fi copiată. Selectați textul de mai sus.'),
            )
          }
          type="button"
        >
          Copiați lista
        </button>
        <button className="btn btn-line" onClick={clear} type="button">
          Goliți lista
        </button>
      </p>
      <p aria-live="polite">{copied}</p>
      <p>
        Butonul deschide programul dumneavoastră de e-mail, cu lista scrisă deja. Puteți și suna la <a href="tel:+40724571173">0724 571 173</a>.
      </p>
    </div>
  )
}
