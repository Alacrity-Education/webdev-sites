'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { clear, toggle, useOrder } from './order'

/** The picked products and the data RTS asks for, ready to leave as an e-mail from the visitor's own mail program. */
export const OrderList: React.FC<{ email: string; company: string[]; person: string[] }> = ({ email, company, person }) => {
  const items = useOrder()
  const [firm, setFirm] = useState(true)
  const [copied, setCopied] = useState(false)
  const body = [
    'Bună ziua,',
    '',
    'Doresc să comand:',
    ...(items.length ? items.map((i) => `- ${i}, bucăți: 1`) : ['- ']),
    '',
    firm ? 'Date pentru persoane juridice' : 'Date pentru persoane fizice',
    ...(firm ? company : person).map((f) => `${f}: `),
  ].join('\n')
  const mail = `mailto:${email}?subject=${encodeURIComponent('Comandă')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
  return (
    <div className="order">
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
          Nu ați ales încă nimic. Apăsați „Adaugă” la produsele dorite din <Link href="/tarife">lista de tarife</Link>, apoi reveniți aici. Puteți scrie și direct.
        </p>
      )}
      <fieldset>
        <legend>Cine comandă?</legend>
        <label>
          <input checked={firm} name="cine" onChange={() => setFirm(true)} type="radio" /> Firmă sau instituție
        </label>
        <label>
          <input checked={!firm} name="cine" onChange={() => setFirm(false)} type="radio" /> Persoană fizică
        </label>
      </fieldset>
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
          : 'E-mailul cuprinde lista de mai sus și rubricile de completat. Pleacă din programul dumneavoastră de e-mail; dacă acesta nu se deschide, copiați textul. Lista rămâne numai în acest browser.'}
      </p>
    </div>
  )
}
