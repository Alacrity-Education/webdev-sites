'use client'
import React, { useState } from 'react'
import type { County } from '@/types'

const tel = (p: string) => `tel:+4${p.replace(/\s/g, '')}`

/** Choose a county: the sales representative, the delivery phone and the page with the representative's contact details. */
export const CountyFinder: React.FC<{ counties: County[]; phone: string; heading?: 'h2' | 'h3' }> = ({ counties, phone, heading: H = 'h3' }) => {
  const [at, setAt] = useState('Brașov')
  const c = counties.find((x) => x.county === at)!
  return (
    <div className="finder">
      <div className="finder-pick">
        <label htmlFor="judet">Alegeți județul</label>
        <select id="judet" onChange={(e) => setAt(e.target.value)} value={at}>
          {counties.map((x) => (
            <option key={x.county}>{x.county}</option>
          ))}
        </select>
      </div>
      <div aria-live="polite" className="finder-card">
        <p className="finder-role">{c.role}</p>
        <H>{c.rep}</H>
        <p>
          <a href={c.page}>
            Telefonul și e-mailul reprezentantului
            <span aria-hidden="true" className="ext">
              {'\u2060\u00a0↗'}
            </span>
            <span className="sr"> (pe alt site)</span>
          </a>
        </p>
        <p>
          {c.delivery ? 'Livrări săptămânale: ' : 'Sediul central: '}
          <a href={tel(c.delivery ?? phone)}>{c.delivery ?? phone}</a>
        </p>
      </div>
    </div>
  )
}
