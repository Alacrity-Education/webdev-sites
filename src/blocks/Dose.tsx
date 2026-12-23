'use client'
import React, { useId, useState } from 'react'
import { joined } from '@/components/Md'

/** Standard dose published by the firm: 1 kg of fibre for each m³ of mix, ±10%. */
const KG_PER_M3 = 1
const TOLERANCE = 0.1

/** Reads "12,5", "12.5" and, as Romanians write thousands, "1.200" and "1 200". */
const read = (s: string) => {
  let t = s.trim()
  if (/^[1-9]\d{0,2}([. \u00a0]\d{3})+(,\d+)?$/.test(t)) t = t.replace(/[. \u00a0]/g, '')
  const n = Number(t.replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? n : 0
}
const kg = (n: number) => n.toLocaleString('ro-RO', { maximumFractionDigits: n < 10 ? 2 : n < 100 ? 1 : 0 })

/** Fibre needed for a slab: area × thickness × the standard dose. */
export const Dose: React.FC<{ title: string; text: string; id?: string }> = ({ title, text, id }) => {
  const uid = useId()
  const [area, setArea] = useState('100')
  const [thick, setThick] = useState('15')
  const m3 = (read(area) * read(thick)) / 100
  const dose = m3 * KG_PER_M3
  return (
    <section className="band tone-pale" id={id}>
      <div className="wrap dose">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <p>{joined(text)}</p>
        </div>
        <div className="dose-box">
          <div className="dose-inputs">
            <label htmlFor={`${uid}-a`}>
              Suprafața, m²
              <input autoComplete="off" id={`${uid}-a`} inputMode="decimal" onChange={(e) => setArea(e.target.value)} value={area} />
            </label>
            <label htmlFor={`${uid}-t`}>
              Grosimea, cm
              <input autoComplete="off" id={`${uid}-t`} inputMode="decimal" onChange={(e) => setThick(e.target.value)} value={thick} />
            </label>
          </div>
          <p aria-live="polite" className="dose-out">
            {dose ? (
              <>
                <strong>{kg(dose)}&nbsp;kg de fibre</strong>
                <span>
                  pentru {kg(m3)}&nbsp;m³ de beton; cu ±10%, între {kg(dose * (1 - TOLERANCE))} și {kg(dose * (1 + TOLERANCE))}&nbsp;kg
                </span>
              </>
            ) : (
              <span>Scrieți suprafața și grosimea, în cifre.</span>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
