'use client'
import React, { useId, useState } from 'react'

/** Published on imcop.ro, the same for Clasic and Avantaj except the weight of a tile. */
const PER_M2 = [9.8, 10.6] // tiles, at an overlap of 75 and 100 mm
const BATTEN = [2.9, 3.1] // metres of batten per square metre
const SIDE = 3 // side tiles per metre of verge
const RIDGE = 3 // ridge tiles per metre
const WEIGHT = { Clasic: 4.3, Avantaj: 4.1 }

const whole = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.')
const up = (n: number) => Math.ceil(n - 1e-6)
const range = (a: string, b: string) => (a === b ? a : `${a}⁠–⁠${b}`)
const num = (s: string) => {
  const n = Number(s.replace(/\s/g, '').replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? Math.min(n, 20000) : 0
}

/** Turns the measures of a roof into the pieces to ask for, with the company's own consumption figures. */
export function Estimate() {
  const id = useId()
  const [area, setArea] = useState('150')
  const [verge, setVerge] = useState('16')
  const [ridge, setRidge] = useState('10')
  const [line, setLine] = useState<keyof typeof WEIGHT>('Clasic')
  const [a, v, r] = [num(area), num(verge), num(ridge)]
  const [lo, hi] = PER_M2.map((n) => up(a * n)) as [number, number]
  const rows: [string, string][] = [
    [`Țigle ${line}`, `${range(whole(lo), whole(hi))} buc.`],
    ['Greutatea țiglelor', `${range(whole(lo * WEIGHT[line]), whole(hi * WEIGHT[line]))} kg`],
    ['Laterale, pentru pazie', `${whole(up(v * SIDE))} buc.`],
    ['Coame', `${whole(up(r * RIDGE))} buc.`],
    ['Șipci 30 × 50 mm', `${range(whole(up(a * BATTEN[0]!)), whole(up(a * BATTEN[1]!)))} m`],
  ]
  const field = (key: string, label: string, unit: string, value: string, set: (s: string) => void) => (
    <p className="field">
      <label htmlFor={`${id}-${key}`}>{label}</label>
      <span className="unit">
        <input id={`${id}-${key}`} inputMode="decimal" onChange={(e) => set(e.target.value)} type="text" value={value} />
        <span>{unit}</span>
      </span>
    </p>
  )
  return (
    <div className="estimate">
      <form onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>Țiglă</legend>
          <div className="try-row">
            {(Object.keys(WEIGHT) as (keyof typeof WEIGHT)[]).map((l) => (
              <label className="pill" key={l}>
                <input checked={line === l} name={`${id}-line`} onChange={() => setLine(l)} type="radio" />
                <span>{l}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {field('area', 'Suprafața acoperișului', 'mp', area, setArea)}
        {field('verge', 'Lungimea paziilor', 'm', verge, setVerge)}
        {field('ridge', 'Lungimea coamelor', 'm', ridge, setRidge)}
      </form>
      <dl aria-live="polite">
        {rows.map(([k, val]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{val}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
