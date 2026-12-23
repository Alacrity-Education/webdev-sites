'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { clear, toggle, useRequest } from './request'

/** The picked products, ready to leave as an e-mail from the visitor's own mail program. */
export const RequestList: React.FC<{ email: string }> = ({ email }) => {
  const items = useRequest()
  const [copied, setCopied] = useState(false)
  const body = [
    'Bună ziua,',
    '',
    'Doresc preț și disponibilitate pentru:',
    ...items.map((i) => `- ${i}`),
    '',
    'Cantități, mărimi și culori: ',
    'Inscripționare (text sau siglă, dacă doriți): ',
    '',
    'Nume: ',
    'Companie: ',
    'Telefon: ',
  ].join('\n')
  const mail = `mailto:${email}?subject=${encodeURIComponent('Comandă echipamente de protecție')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
  return (
    <div className="request">
      {items.length ? (
        <>
          <ul>
            {items.map((i) => (
              <li key={i}>
                <span>{i}</span>
                <button onClick={() => toggle(i)} type="button">
                  Scoateți<span className="sr">: {i}</span>
                </button>
              </li>
            ))}
          </ul>
          <button className="clear" onClick={clear} type="button">
            Goliți lista
          </button>
        </>
      ) : (
        <p>
          Nu ați ales încă niciun produs. În <Link href="/produse">lista de produse</Link>, apăsați „Adaugă în listă” la fiecare produs dorit, apoi reveniți aici. Puteți scrie și direct, cu numele sau codul produsului.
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
        {copied ? `Textul este copiat. Trimiteți-l la ${email}.` : 'Mesajul pleacă din programul dumneavoastră de e-mail. Lista rămâne numai în acest browser.'}
      </p>
    </div>
  )
}
