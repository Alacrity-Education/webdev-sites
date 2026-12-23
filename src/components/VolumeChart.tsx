'use client'

import Link from 'next/link'
import React, { useState } from 'react'

type Group = { slug: string; title: string; models: { name: string; slug: string; volume: number }[] }

const START = 20

/** Romanian puts "de" after numbers that end in 00 or 20 to 99: 19 metri, 20 de metri. */
const cubicMetres = (n: number) => `${n} ${n % 100 === 0 || n % 100 > 19 ? 'de ' : ''}metri cubi`

/** A slider for the volume of the body. Units whose published maximum reaches it stay coloured. */
export const VolumeChart: React.FC<{ groups: Group[] }> = ({ groups }) => {
  const [wanted, setWanted] = useState(START)
  const all = groups.flatMap((g) => g.models)
  const max = Math.max(...all.map((m) => m.volume))
  const fits = all.filter((m) => m.volume >= wanted).length
  return (
    <div className="chart" style={{ '--wanted': `${(wanted / max) * 100}%` } as React.CSSProperties}>
      <div className="chart-ask">
        <label htmlFor="volum">Volumul util al caroseriei</label>
        <input
          aria-valuetext={cubicMetres(wanted)}
          id="volum"
          max={max}
          min={5}
          onChange={(e) => setWanted(Number(e.target.value))}
          type="range"
          value={wanted}
        />
        <output htmlFor="volum">
          <strong>{wanted} m³</strong> <span>{fits === 1 ? 'Ajunge un model' : `Ajung ${fits} modele`}</span>
        </output>
      </div>
      <div className="chart-groups">
        {groups.map((g) => (
          <div key={g.slug}>
            <h3>{g.title}</h3>
            <ul>
              {g.models.map((m) => (
                <li className={m.volume >= wanted ? 'fits' : undefined} key={m.slug}>
                  <Link href={`/produse/${g.slug}#${m.slug}`}>
                    <span className="chart-name">{m.name}</span>
                    <span className="chart-value">{m.volume} m³</span>
                    <span aria-hidden="true" className="chart-track">
                      <span style={{ width: `${(m.volume / max) * 100}%` }} />
                    </span>
                    {m.volume < wanted && <span className="sr">, sub volumul ales</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
