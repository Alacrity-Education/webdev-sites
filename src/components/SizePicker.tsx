'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import type { Size } from '@/types'
import { bolt, threadLength } from './bolt'
import { toggle, useRequest } from './request'

export type Fastener = { title: string; kind: string; din: string; href: string; sizes: Size[]; draw?: 'full' | 'part'; note?: string }

const Chips: React.FC<{ legend: string; children: React.ReactNode }> = ({ legend, children }) => (
  <fieldset>
    <legend>{legend}</legend>
    <div className="chips">{children}</div>
  </fieldset>
)

/** The bolt to scale: every one is fitted to the same width, so thick and short looks thick and short. */
const Drawing: React.FC<{ d: number; l: number; part: boolean; label: string }> = ({ d, l, part, label }) => {
  const b = bolt(d, l, part ? threadLength(d, l) : l)
  const w = l + b.k
  const h = 2 * b.e
  const u = Math.max(w / 640, h / 190)
  const f = 26 * u
  return (
    <svg aria-label={`Desen orientativ: ${label}`} className="scale" role="img" viewBox={`${-b.k - (720 * u - w) / 2} ${-125 * u} ${720 * u} ${290 * u}`}>
      <path className="axis" d={`M${-b.k - 30 * u} 0H${l + 30 * u}`} style={{ strokeDasharray: [18, 5, 4, 5].map((n) => n * u).join(' '), strokeWidth: 1.5 * u }} />
      <path className="red" d={b.shank} />
      <path className="red-line" d={b.lines} style={{ strokeWidth: Math.min(d * 0.03, 2 * u) }} />
      <path className="red" d={b.head} />
      <path className="red-line" d={b.faces} style={{ strokeWidth: 2 * u }} />
      <g className="dim">
        <path d={`M0 ${b.e + 6 * u}V${125 * u}M${l} ${d / 2 + 6 * u}V${125 * u}M0 ${117 * u}H${l}`} style={{ strokeWidth: 1.5 * u }} />
        <text style={{ fontSize: f }} x={l / 2} y={117 * u + f * 1.05}>
          {l} mm
        </text>
      </g>
    </svg>
  )
}

export const SizePicker: React.FC<{ items: Fastener[]; start?: { din: string; d: string; l: number } }> = ({ items, start }) => {
  const [i, setI] = useState(() => Math.max(0, items.findIndex((x) => x.din === start?.din)))
  const [d, setD] = useState(start?.d ?? '')
  const [l, setL] = useState(start?.l ?? 0)
  const picked = useRequest()
  const item = items[i]!
  const size = item.sizes.find((s) => s.d === d) ?? item.sizes[0]!
  const length = size.l.includes(l) ? l : (size.l[0] ?? 0)
  const label = length ? `${size.d} × ${length}` : size.d
  const line = `${item.title}, ${label}`
  const on = picked.includes(line)
  return (
    <div className="picker">
      <div className="picker-form">
        <label>
          <span>Piesa</span>
          <select onChange={(e) => setI(Number(e.target.value))} value={i}>
            {items.map((x, n) => (
              <option key={x.din} value={n}>
                {x.title}
              </option>
            ))}
          </select>
        </label>
        <Chips legend="Diametrul">
          {item.sizes.map((s) => (
            <button aria-pressed={s === size} className="chip" key={s.d} onClick={() => setD(s.d)} type="button">
              {s.d}
            </button>
          ))}
        </Chips>
        {size.l.length > 0 && (
          <Chips legend="Lungimea, în mm">
            {size.l.map((n) => (
              <button aria-pressed={n === length} className="chip" key={n} onClick={() => setL(n)} type="button">
                {n}
              </button>
            ))}
          </Chips>
        )}
        {item.note && <p className="muted">{item.note}</p>}
      </div>
      <div className="picker-out">
        {item.draw && length ? (
          <Drawing d={parseFloat(size.d.slice(1).replace(',', '.'))} l={length} label={line} part={item.draw === 'part'} />
        ) : null}
        <p aria-live="polite" className="picker-size">
          <strong>{label}</strong>
          <span>{item.title}</span>
        </p>
        <p className="actions">
          <button aria-pressed={on} className="btn" onClick={() => toggle(line)} type="button">
            {on ? 'Scoate din cerere' : 'Adaugă în cerere'}
          </button>
          <Link className="btn btn-line" href={item.href}>
            Toate dimensiunile
          </Link>
        </p>
      </div>
    </div>
  )
}
