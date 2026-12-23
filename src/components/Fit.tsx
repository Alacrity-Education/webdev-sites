'use client'
import React, { useState } from 'react'
import type { Machines } from '@/types'

type Mode = 'milling' | 'turning'
const NB = '\u00a0'
const W = 1100

/** One machine's largest part, drawn from above; every drawing on the page has the same scale. The visitor's part lies over it. */
const Drawing: React.FC<{ w: number; h: number; room: number; part?: [number, number]; ok?: boolean }> = ({ w, h, room: H, part, ok }) => (
  <svg aria-hidden="true" className="drawing" viewBox={`-6 -6 ${W} ${H}`}>
    <rect className="d-room" height={h} width={w} x="0" y={H - 20 - h} />
    {part && <rect className={ok ? 'd-part' : 'd-part d-big'} height={part[1]} width={part[0]} x="0" y={H - 20 - part[1]} />}
  </svg>
)

const num = (s: string) => {
  const n = Number(s.trim().replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? n : 0
}
const count = (n: number, one: string, many: string) => (n === 1 ? `un ${one}` : `${n} ${many}`)

/** Compares a part with the published working dimensions. */
export const Fit: React.FC<{ machines: Machines; email: string }> = ({ machines, email }) => {
  const [mode, setMode] = useState<Mode>('milling')
  const [size, setSize] = useState(['', '', ''])
  const [a, b, c] = size.map(num) as [number, number, number]
  const milling = mode === 'milling'
  const ready = milling ? !!(a && b && c) : !!(a && b)
  // On the table a part can be turned by a quarter, so its longer side lies along the longer travel.
  const long = Math.max(a, b)
  const short = Math.min(a, b)
  const fitsM = machines.milling.map((m) => milling && ready && long <= m.x && short <= m.y && c <= m.z)
  const fitsT = machines.turning.map((m) => !milling && ready && a <= m.d && b <= m.l)
  const n = [...fitsM, ...fitsT].filter(Boolean).length
  const labels = milling ? ['Lungime', 'Lățime', 'Înălțime'] : ['Diametru', 'Lungime']
  const dims = milling ? `${a} × ${b} × ${c} mm` : `Ø ${a} × ${b} mm`
  const mail =
    `mailto:${email}?subject=${encodeURIComponent(`Cerere de ofertă: piesă ${milling ? 'frezată' : 'strunjită'}`)}` +
    `&body=${encodeURIComponent(`Dimensiuni: ${dims}\nMaterial:\nNumăr de bucăți:\nTelefon:\n\n(atașați desenul: STEP, IGES, DXF sau DWG)`)}`

  const tag = (ok: boolean) => ok && <strong className="ok">Se încadrează</strong>
  return (
    <div className="fit">
      <form className="fit-form" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>Verificați o piesă (în mm)</legend>
          <div className="modes">
            {(['milling', 'turning'] as const).map((m) => (
              <label key={m}>
                <input checked={mode === m} name="tip" onChange={() => (setMode(m), setSize(['', '', '']))} type="radio" value={m} />
                {m === 'milling' ? 'Frezată' : 'Strunjită'}
              </label>
            ))}
          </div>
          <div className="sizes">
            {labels.map((l, i) => (
              <label key={l}>
                {l}
                <input autoComplete="off" inputMode="decimal" onChange={(e) => setSize(size.map((v, k) => (k === i ? e.target.value : v)))} type="text" value={size[i]} />
              </label>
            ))}
          </div>
        </fieldset>
        <p aria-live="polite" className="result">
          {!ready
            ? 'Scrieți dimensiunile piesei. Mașinile potrivite sunt marcate în listă.'
            : n
              ? `Piesa se încadrează în dimensiunile de lucru pentru ${milling ? count(n, 'centru de frezare', 'centre de frezare') : count(n, 'strung', 'strunguri')}.`
              : 'Piesa depășește dimensiunile din listă. Sunați-ne, vedem împreună ce se poate face.'}
        </p>
        {ready && (
          <p>
            <a className="btn" href={mail}>
              Trimiteți pe e-mail
            </a>
          </p>
        )}
      </form>
      <div className="fit-list">
        <h3>Frezare</h3>
        <ul className="machines">
          {machines.milling.map((m, i) => (
            <li data-ok={fitsM[i] || undefined} key={m.name}>
              <Drawing h={m.y} room={900} ok={fitsM[i]} part={milling && ready ? [long, short] : undefined} w={m.x} />
              <h4>{m.name}</h4>
              <p>
                {m.axes} axe{tag(fitsM[i]!)}
              </p>
              <p>{`X${NB}${m.x}, Y${NB}${m.y}, Z${NB}${m.z}${NB}mm`}</p>
            </li>
          ))}
        </ul>
        <h3>Strunjire</h3>
        <ul className="machines">
          {machines.turning.map((m, i) => (
            <li data-ok={fitsT[i] || undefined} key={m.name}>
              <Drawing h={m.d} room={260} ok={fitsT[i]} part={!milling && ready ? [b, a] : undefined} w={m.l} />
              <h4>{m.name}</h4>
              <p>Strung CNC{tag(fitsT[i]!)}</p>
              <p>{`Ø${NB}${m.d}, lungime ${m.l}${NB}mm`}</p>
            </li>
          ))}
        </ul>
        <p className="muted">Dreptunghiurile arată spațiul de lucru la aceeași scară, văzut de sus la frezare și din lateral la strunjire.</p>
      </div>
    </div>
  )
}
