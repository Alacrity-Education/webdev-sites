'use client'
import React, { useState } from 'react'
import { toggle, useRequest } from './request'

type Size = [number, number]
const name = ([w, h]: Size) => `${w} × ${h} mm`
const item = (s: Size) => `Etichete autocolante ${name(s)}`
const same = (a: Size, b: Size) => a[0] === b[0] && a[1] === b[1]
const mm = (s: string) => Number(s.replace(',', '.')) || 0

/** The label at one scale with its ruler, one mark for every 10 mm. */
const Drawing: React.FC<{ size: Size }> = ({ size: [w, h] }) => {
  const k = Math.min(2.4, 264 / w, 300 / h)
  const [x, y] = [44, 40]
  const marks = (n: number) => Array.from({ length: Math.floor(n / 10) + 1 }, (_, i) => i * 10)
  return (
    <svg aria-hidden="true" className="drawing" height={h * k + y + 20} viewBox={`0 0 ${Math.max(w * k, 60) + x + 20} ${h * k + y + 20}`} width={Math.max(w * k, 60) + x + 20}>
      <path d={marks(w).map((m) => `M${x + m * k} 32v${m % 50 ? -6 : -12}`).join('') + marks(h).map((m) => `M36 ${y + m * k}h${m % 50 ? -6 : -12}`).join('')} stroke="currentColor" />
      <text x={x + (w * k) / 2} y="14" textAnchor="middle">
        {w}
      </text>
      <text textAnchor="middle" transform={`translate(14 ${y + (h * k) / 2}) rotate(-90)`}>
        {h}
      </text>
      <rect fill="#fff" height={h * k} rx={Math.min(5, h * k * 0.2)} width={w * k} x={x} y={y} />
    </svg>
  )
}

/** Every size on the company's list. Two numbers bring the nearest ones to the front. */
export const SizeFinder: React.FC<{ list: Size[] }> = ({ list }) => {
  const [w, setW] = useState('')
  const [h, setH] = useState('')
  const [size, setSize] = useState<Size>([100, 150])
  const picked = useRequest()
  const [a, b] = [mm(w), mm(h)]
  const far = (s: Size) => (a ? Math.abs(s[0] - a) : 0) + (b ? Math.abs(s[1] - b) : 0)
  const shown = a || b ? [...list].sort((s, t) => far(s) - far(t)).slice(0, 12) : list
  const exact = shown.filter((s) => far(s) === 0).length
  const on = picked.includes(item(size))
  return (
    <div className="sizes">
      <div>
        <form className="size-form" onSubmit={(e) => e.preventDefault()}>
          <p>
            <label htmlFor="w">Lățime, mm</label>
            <input autoComplete="off" id="w" inputMode="decimal" onChange={(e) => setW(e.target.value)} value={w} />
          </p>
          <span aria-hidden="true">×</span>
          <p>
            <label htmlFor="h">Înălțime, mm</label>
            <input autoComplete="off" id="h" inputMode="decimal" onChange={(e) => setH(e.target.value)} value={h} />
          </p>
          {(w || h) && (
            <button
              className="clear"
              onClick={() => {
                setW('')
                setH('')
              }}
              type="button"
            >
              Toate dimensiunile
            </button>
          )}
        </form>
        <p aria-live="polite" className="status">
          {!(a || b)
            ? `${list.length} de dimensiuni în listă`
            : exact
              ? `${exact === 1 ? 'O dimensiune se potrivește' : `${exact} dimensiuni se potrivesc`} exact. Urmează cele mai apropiate.`
              : 'Dimensiunea exactă nu este în listă. Acestea sunt cele mai apropiate; se pot face și ștanțe la cerere.'}
        </p>
        <ul className="chips">
          {shown.map((s) => (
            <li key={name(s)}>
              <button aria-pressed={same(s, size)} data-in={picked.includes(item(s)) || undefined} onClick={() => setSize(s)} type="button">
                {s[0]}
                {'\u00a0×\u00a0'}
                {s[1]}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="size-view">
        <Drawing size={size} />
        <p aria-live="polite">
          <strong>{name(size)}</strong>
        </p>
        <button aria-pressed={on} className="btn" onClick={() => toggle(item(size))} type="button">
          {on ? 'Scoateți din cerere' : 'Adaugă în cerere'}
        </button>
      </div>
    </div>
  )
}
