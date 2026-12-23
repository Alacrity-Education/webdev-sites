'use client'
import React, { useState } from 'react'

const num = (s: string) => Number(s.trim().replace(',', '.'))
const show = (n: number, digits: number) => n.toLocaleString('ro-RO', { minimumFractionDigits: digits, maximumFractionDigits: digits })

const Field: React.FC<{ id: string; label: string; unit: string; value: string; set: (v: string) => void }> = ({ id, label, unit, value, set }) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <span>
      <input id={id} inputMode="decimal" onChange={(e) => set(e.target.value)} value={value} /> {unit}
    </span>
  </div>
)

/** Uphole velocity, with the company's own formula: v = Q × 20000 / (942 × (D² − d²)). */
export function Calculator() {
  const [hole, setHole] = useState('152')
  const [rod, setRod] = useState('88,9')
  const [flow, setFlow] = useState('600')
  const [D, d, Q] = [num(hole), num(rod), num(flow)]
  const ring = 942 * (D * D - d * d)
  const ok = [D, d, Q].every((n) => Number.isFinite(n) && n > 0) && D > d
  const v = (Q * 20000) / ring
  const need = (speed: number) => show(Math.round((speed * ring) / 20000), 0)
  const rounded = Math.round(v * 100) / 100
  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()}>
      <div>
        <Field id="foraj" label="Diametru foraj" set={setHole} unit="mm" value={hole} />
        <Field id="prajini" label="Diametru prăjini" set={setRod} unit="mm" value={rod} />
        <Field id="debit" label="Debit pompă" set={setFlow} unit="l/min" value={flow} />
      </div>
      <output htmlFor="foraj prajini debit">
        {ok ? (
          <>
            <strong>{show(v, 2)} m/s</strong>
            <span>
              {rounded < 0.3
                ? 'Sub 0,3 m/s pompa este subdimensionată.'
                : rounded <= 0.6
                  ? 'Este în intervalul optim, 0,3–0,6 m/s.'
                  : 'Este peste intervalul optim, 0,3–0,6 m/s.'}
            </span>
            <span>
              Pentru 0,3–0,6 m/s în acest foraj trebuie un debit de {need(0.3)}–{need(0.6)} l/min.
            </span>
          </>
        ) : (
          <span>{D > 0 && D <= d ? 'Diametrul forajului trebuie să fie mai mare decât al prăjinilor.' : 'Completați cele trei valori cu numere mai mari ca zero.'}</span>
        )}
      </output>
    </form>
  )
}
