'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import type { SchemeState } from '@/types'

/** Four corners of a panel lying on the roof, whose long side narrows towards the ridge. */
const roofX = (x: number, y: number) => 300 + (x - 300) * (1 - ((250 - y) / 160) * 0.3)
const panel = (col: number, row: number) => {
  const x = 112 + col * 96
  const y = 236 - row * 64
  const at = (px: number, py: number) => `${roofX(px, py).toFixed(1)},${py}`
  return [at(x, y), at(x + 88, y), at(x + 88, y - 56), at(x, y - 56)].join(' ')
}

/** The customer's first choice, drawn: a house that works with the grid, or one that keeps its own energy.
 *  The green cable is the plug-and-cable of the company's logo. */
export function Scheme({ states }: { states: SchemeState[] }) {
  const [at, setAt] = useState(0)
  const s = states[at]!
  const on = s.kind === 'on'
  return (
    <div className="scheme">
      <p className="scheme-ask" id="intrebare">Casa are branșament la rețeaua electrică?</p>
      <div aria-labelledby="intrebare" className="scheme-switch" role="group">
        {states.map((o, i) => (
          <button aria-pressed={i === at} key={o.kind} onClick={() => setAt(i)} type="button">
            {o.label}
          </button>
        ))}
      </div>
      <svg aria-label={`Desen: ${s.parts.join(', ')}`} className="scheme-art" role="img" viewBox="0 0 760 440">
        <circle cx="60" cy="64" fill="none" r="30" stroke="var(--blue)" strokeWidth="5" />
        {/* House */}
        <path d="M100 250H500V420H100z" fill="var(--tint)" />
        <path d="M80 250L148 84H452L520 250z" fill="var(--blue)" />
        {[0, 1].flatMap((r) => [0, 1, 2, 3].map((c) => (
          <polygon fill="#fff" key={`${r}${c}`} opacity=".96" points={panel(c, r)} />
        )))}
        {[0, 1].flatMap((r) => [0, 1, 2, 3].map((c) => {
          const y = 236 - r * 64
          const x = 112 + c * 96
          return (
            <path
              d={`M${roofX(x + 44, y)} ${y}L${roofX(x + 44, y - 56)} ${y - 56}M${roofX(x, y - 28)} ${y - 28}H${roofX(x + 88, y - 28)}`}
              key={`l${r}${c}`}
              stroke="var(--blue)"
              strokeWidth="2.5"
            />
          )
        }))}
        <path d="M140 316h64v104h-64z" fill="var(--blue)" />
        <circle cx="190" cy="370" fill="#fff" r="4" />
        <path d="M232 306h66v54h-66z" fill="#fff" stroke="var(--blue)" strokeWidth="5" />
        <path d="M265 306v54M232 333h66" stroke="var(--blue)" strokeWidth="3" />
        {/* From the roof to the inverter */}
        <path className="cable" d="M412 236V288" />
        <rect fill="#fff" height="62" rx="6" stroke="var(--blue)" strokeWidth="5" width="54" x="385" y="288" />
        <path d="M398 306h28" stroke="var(--blue)" strokeWidth="5" />
        <path d="M399 330q6.5-11 13 0t13 0" fill="none" stroke="var(--green)" strokeWidth="4" />
        {on ? (
          <g>
            <path className="cable" d="M439 319H560q30 0 30-30V150q0-24 24-24h26" />
            <path d="M656 90V420M618 126h76M630 158h52" fill="none" stroke="var(--ink)" strokeWidth="7" />
            <path d="M688 122Q730 142 760 142M676 154Q724 178 760 178" fill="none" stroke="var(--ink)" strokeWidth="3" />
          </g>
        ) : (
          <g>
            <path className="cable" d="M412 350V382" />
            {[0, 1].map((i) => (
              <g key={i}>
                <rect fill="var(--green)" height="36" rx="4" width="54" x={354 + i * 60} y="384" />
                <path d={`M${364 + i * 60} 380h10M${388 + i * 60} 380h10`} stroke="var(--green)" strokeWidth="8" />
                <path d={`M${374 + i * 60} 402h14M${381 + i * 60} 395v14`} stroke="#fff" strokeWidth="3.5" />
              </g>
            ))}
            <path className="cable" d="M439 319H548q28 0 28 28v20" />
            <rect fill="#fff" height="46" rx="6" stroke="var(--ink)" strokeWidth="5" width="112" x="552" y="368" />
            <circle cx="586" cy="391" fill="none" r="11" stroke="var(--ink)" strokeWidth="4" />
            <path d="M614 383h34M614 397h34" stroke="var(--ink)" strokeWidth="4" />
            <path d="M664 380h16v-22" fill="none" stroke="var(--ink)" strokeWidth="5" />
          </g>
        )}
        <path d="M20 422H740" stroke="var(--ink)" strokeWidth="5" />
      </svg>
      <div aria-live="polite">
        <ul className="scheme-parts">
          {s.parts.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p>
          {s.text} <Link href={s.link.href}>{s.link.label}</Link>
        </p>
      </div>
    </div>
  )
}
