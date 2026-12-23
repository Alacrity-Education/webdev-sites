'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { AddOwn } from './AddOwn'
import { clear, products, toggle, useRequest } from './request'

/** The picked products, ready to leave as an e-mail from the visitor's own mail program. */
export const RequestList: React.FC<{ email: string }> = ({ email }) => {
  const items = useRequest()
  const [note, setNote] = useState('')
  const body = ['Bună ziua,', '', 'Vă rog o ofertă pentru:', ...(items.length ? items : ['']).map((i) => `- ${i}${i && ', cantitate: '}`), '', 'Nume: ', 'Instituție sau firmă: ', 'Telefon: '].join('\n')
  const mail = `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
  return (
    <div className="request">
      <section>
        <h2>{items.length ? `${products(items.length)} în cerere` : 'Niciun produs ales'}</h2>
        {items.length ? (
          <>
            <ul className="chosen">
              {items.map((i) => (
                <li key={i}>
                  <span>{i}</span>
                  <button onClick={() => toggle(i)} type="button">
                    Scoateți<span className="sr">: {i}</span>
                  </button>
                </li>
              ))}
            </ul>
            <button className="plain" onClick={clear} type="button">
              Goliți lista
            </button>
          </>
        ) : (
          <p>
            Bifați produsele în <Link href="/produse">lista de produse</Link> sau scrieți mai jos ce căutați.
          </p>
        )}
        <AddOwn label="Alt produs" />
      </section>
      <section>
        <h2>Trimiteți cererea</h2>
        <p>Completați cantitățile și datele de contact direct în e-mail.</p>
        <p className="actions">
          <a className="btn" href={mail}>
            Deschideți e-mailul
          </a>
          <button
            className="btn btn-line"
            onClick={() =>
              navigator.clipboard.writeText(body).then(
                () => setNote(`Textul este copiat. Trimiteți-l la ${email}.`),
                () => setNote(`Textul nu a putut fi copiat. Scrieți la ${email}.`),
              )
            }
            type="button"
          >
            Copiați textul
          </button>
        </p>
        <p aria-live="polite" className="muted">
          {note || 'Lista rămâne numai în acest browser.'}
        </p>
      </section>
    </div>
  )
}
