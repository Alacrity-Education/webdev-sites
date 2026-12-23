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
    items.length ? 'Vă rog o ofertă pentru:' : 'Vă rog o ofertă pentru: ',
    ...items.map((i) => `- ${i}`),
    '',
    'Pentru etichete: dimensiune (lățime × înălțime, mm), material, cantitate, diametrul miezului, imprimanta folosită: ',
    '',
    'Pentru imprimante: ce etichete tipăriți și în ce dimensiuni, câte pe zi, unde (birou, magazin, depozit), cu ce program: ',
    '',
    'Nume: ',
    'Companie: ',
    'Telefon: ',
  ].join('\n')
  const mail = `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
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
          Nu ați ales încă niciun produs. Pe paginile de <Link href="/produse">produse</Link>, apăsați „Adaugă în cerere”, apoi reveniți aici. Puteți scrie și direct.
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
