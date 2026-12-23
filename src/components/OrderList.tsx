'use client'
import React, { useState } from 'react'
import { lei } from '@/utilities/lei'

type Item = { id: number; name: string; price: number }

/** The price list. The quantities become an e-mail that the visitor sends from their own program. */
export const OrderList: React.FC<{ email: string; groups: { name: string; items: Item[] }[] }> = ({ email, groups }) => {
  const [wanted, setWanted] = useState<Record<number, number>>({})
  const [copied, setCopied] = useState(false)
  const chosen = groups.flatMap((g) => g.items).filter((i) => wanted[i.id])
  const body = [
    'Bună ziua,',
    '',
    chosen.length ? 'Doresc o ofertă pentru:' : 'Doresc o ofertă pentru mături.',
    ...chosen.map((i) => `- ${i.name}: ${wanted[i.id]} buc.`),
    '',
    'Vă rog să confirmați prețul, stocul și livrarea.',
    '',
    'Nume:',
    'Telefon:',
    'Localitate:',
  ].join('\n')
  const mail = `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă: mături')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`

  return (
    <div className="order">
      <div>
        {groups.map((g) => (
          <table key={g.name}>
            <caption>{g.name}</caption>
            <thead className="sr">
              <tr>
                <th scope="col">Model</th>
                <th scope="col">Preț</th>
                <th scope="col">Bucăți</th>
              </tr>
            </thead>
            <tbody>
              {g.items.map((i) => (
                <tr key={i.id}>
                  <th scope="row">{i.name}</th>
                  <td className="price">{lei(i.price)}</td>
                  <td>
                    <label>
                      <span className="sr">{i.name}, </span>buc.
                      <input
                        inputMode="numeric"
                        max={9999}
                        min={0}
                        onChange={(e) => {
                          const n = Math.min(9999, Math.max(0, Math.floor(Number(e.target.value) || 0)))
                          setCopied(false)
                          setWanted({ ...wanted, [i.id]: n })
                        }}
                        placeholder="0"
                        type="number"
                        value={wanted[i.id] || ''}
                      />
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
      <div className="request">
        <h3>Cererea dumneavoastră</h3>
        <div aria-live="polite">
          {chosen.length ? (
            <ul>
              {chosen.map((i) => (
                <li key={i.id}>
                  {i.name}: <strong>{wanted[i.id]} buc.</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p>Niciun model ales încă.</p>
          )}
        </div>
        <p className="actions">
          <a className="btn" href={mail}>
            Deschideți e-mailul
          </a>
          <button
            className="btn btn-line"
            onClick={() => navigator.clipboard.writeText(body).then(() => setCopied(true), () => setCopied(false))}
            type="button"
          >
            {copied ? 'Text copiat' : 'Copiați textul'}
          </button>
        </p>
        <p>
          Sau scrieți direct la <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    </div>
  )
}
