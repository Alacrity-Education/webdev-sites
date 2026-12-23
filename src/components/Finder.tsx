'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { inch, pressure } from './size'

export type FinderRow = { type: string; norm: string; system: string; p: number; sizes: number[]; at: string }
type Props = { rows: FinderRow[]; phone: { label: string; href: string }; email: string }

const GROUPS: [string, string][] = [
  ['PN', 'Presiune nominală (PN)'],
  ['Clasa', 'Clasă de presiune (ASME, API)'],
  ['API 6A', 'API 6A'],
]

/** Which valves of the size tables exist for a diameter and a pressure. */
export const Finder: React.FC<Props> = ({ rows, phone, email }) => {
  const [dn, setDn] = useState(200)
  const [press, setPress] = useState('PN|40')
  const sizes = [...new Set(rows.flatMap((r) => r.sizes))].sort((a, b) => a - b)
  const [system, value] = press.split('|') as [string, string]
  const found = rows.filter((r) => r.system === system && r.p === +value && r.sizes.includes(dn))
  const shown = `DN\u00a0${dn}, ${pressure(system, +value)}`
  const asked = shown.replaceAll('\u00a0', ' ')
  const mail = `mailto:${email}?subject=${encodeURIComponent(`Cerere de ofertă: ${asked}`)}&body=${encodeURIComponent(`Bună ziua,\n\nVă rog o ofertă pentru:\n\nTip robinet: \nDimensiune și presiune: ${asked}\nMaterial: \nAcționare: \nCantitate: \n\nNume, firmă, telefon: \n`)}`
  return (
    <div className="finder">
      <form onSubmit={(e) => e.preventDefault()}>
        <h2>Găsiți robinetul după diametru și presiune</h2>
        <p>
          <label htmlFor="dn">Diametru</label>
          <select id="dn" onChange={(e) => setDn(+e.target.value)} value={dn}>
            {sizes.map((s) => (
              <option key={s} value={s}>
                DN {s} ({inch(s)})
              </option>
            ))}
          </select>
        </p>
        <p>
          <label htmlFor="pn">Presiune</label>
          <select id="pn" onChange={(e) => setPress(e.target.value)} value={press}>
            {GROUPS.map(([key, label]) => (
              <optgroup key={key} label={label}>
                {[...new Set(rows.filter((r) => r.system === key).map((r) => r.p))]
                  .sort((a, b) => a - b)
                  .map((p) => (
                    <option key={p} value={`${key}|${p}`}>
                      {pressure(key, p)}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </p>
      </form>
      <div className="found">
        <p aria-live="polite" className="count">
          {found.length === 0 ? `Niciun robinet în tabelele noastre pentru ${shown}.` : found.length === 1 ? `Un tip de robinet pentru ${shown}` : `${found.length} tipuri de robineți pentru ${shown}`}
        </p>
        {found.length > 0 ? (
          <>
            <ul>
              {found.map((r) => (
                <li key={r.type + r.norm + r.at}>
                  <Link href={r.at}>{r.type}</Link>
                  <span>{r.norm}</span>
                </li>
              ))}
            </ul>
            <p className="muted small">Confirmați disponibilitatea înainte de comandă.</p>
          </>
        ) : (
          <p>
            Sunați la <a href={phone.href}>{phone.label}</a> și întrebați de dimensiunea dorită.
          </p>
        )}
        <p>
          <a className="btn" href={mail}>
            Cereți ofertă pe e-mail
          </a>
        </p>
      </div>
    </div>
  )
}
