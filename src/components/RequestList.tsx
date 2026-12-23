'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { money, price } from './price'
import { clear, setQty, toggle, useRequest } from './request'

/** The picked equipment, ready to leave as an e-mail from the visitor's own mail program. */
export const RequestList: React.FC<{ email: string }> = ({ email }) => {
  const items = useRequest()
  const [copied, setCopied] = useState<boolean | null>(null)
  const known = items.filter((i) => typeof i.price === 'number')
  const total = known.reduce((n, i) => n + (i.price as number) * i.qty, 0)
  const body = [
    'Bună ziua,',
    '',
    'Vă rog o ofertă pentru:',
    ...(items.length ? items.map((i) => `- ${i.qty} buc. ${i.name}${i.code ? `, cod ${i.code}` : ''}`) : ['- ']),
    '',
    'Instituția: ',
    'Localitatea: ',
    'Persoana de contact: ',
    'Telefon: ',
  ].join('\n')
  const mail = `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
  return (
    <div className="request">
      {items.length ? (
        <>
          <ul>
            {items.map((i) => (
              <li key={i.name + i.code}>
                <span className="request-name">
                  {i.name}
                  <small>
                    {i.code && `cod ${i.code}, `}
                    {price(i.price)}
                  </small>
                </span>
                <label>
                  <span>Bucăți</span>
                  <input
                    inputMode="numeric"
                    max={999}
                    min={1}
                    onChange={(e) => setQty(i, Math.min(999, Math.max(1, Math.round(Number(e.target.value)) || 1)))}
                    type="number"
                    value={i.qty}
                  />
                </label>
                <button className="text-button" onClick={() => toggle(i)} type="button">
                  Scoateți<span className="sr">: {i.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="request-total">
            {total > 0 && (
              <span>
                Total orientativ, fără TVA: <strong>{money(total)}</strong>
                {known.length < items.length && ', plus produsele cu preț la cerere'}
              </span>
            )}
            <button className="text-button" onClick={clear} type="button">
              Goliți lista
            </button>
          </p>
        </>
      ) : (
        <p>
          Lista este goală. Deschideți un laborator din <Link href="/materiale-didactice">Materiale didactice</Link> și apăsați „Adaugă” la echipamentele dorite, apoi reveniți aici. Puteți scrie și direct.
        </p>
      )}
      <p className="actions">
        <a className="btn" href={mail}>
          Deschideți e-mailul
        </a>
        <button
          className="btn btn-line"
          onClick={() =>
            navigator.clipboard.writeText(body).then(
              () => setCopied(true),
              () => setCopied(false),
            )
          }
          type="button"
        >
          Copiați textul
        </button>
      </p>
      <p aria-live="polite" className="muted">
        {copied
          ? `Textul este copiat. Trimiteți-l la ${email}.`
          : copied === false
            ? `Textul nu a putut fi copiat. Scrieți direct la ${email}.`
            : 'Mesajul pleacă din programul dumneavoastră de e-mail. Lista rămâne numai în acest browser.'}
      </p>
    </div>
  )
}
