'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { type CardMachine, MachineCard } from '@/components/MachineCard'
import { Steam } from '@/components/Steam'
import { cups } from '@/utilities/cups'

const MAX = 200
const SHOWN = 3

/** "How many coffees a day?" The answer is the machines lent from that consumption, closest first. */
export const PickerForm: React.FC<{ machines: CardMachine[]; id?: string }> = ({ machines, id }) => {
  const [place, setPlace] = useState<'office' | 'horeca'>('office')
  const [n, setN] = useState(25)
  const here = machines.filter((m) => m.where.includes(place)).sort((a, b) => b.min!.n - a.min!.n)
  const fit = here.filter((m) => m.min!.n <= n)
  const lowest = here[here.length - 1]!.min!.n
  return (
    <section className="band picker" id={id}>
      <div className="wrap picker-grid">
        <form onSubmit={(e) => e.preventDefault()}>
          <h2>Câte cafele se beau pe zi?</h2>
          <fieldset className="switch">
            <legend className="sr">Unde</legend>
            {(['office', 'horeca'] as const).map((p) => (
              <label key={p}>
                <input
                  checked={place === p}
                  name="unde"
                  onChange={() => {
                    setPlace(p)
                    setN(p === 'office' ? 25 : 100)
                  }}
                  type="radio"
                  value={p}
                />
                <span>{p === 'office' ? 'La birou' : 'În local'}</span>
              </label>
            ))}
          </fieldset>
          <div aria-hidden="true" className="cup">
            <Steam className="steam" />
            <span>{n}</span>
          </div>
          <label className="range">
            <span className="sr">Cafele pe zi</span>
            <input
              aria-valuetext={`${cups(n)} pe zi`}
              max={MAX}
              min={5}
              onChange={(e) => setN(Number(e.target.value))}
              step={5}
              style={{ '--at': `${((n - 5) / (MAX - 5)) * 100}%` } as React.CSSProperties}
              type="range"
              value={n}
            />
            <span aria-hidden="true" className="range-ends">
              <span>5</span>
              <span>{MAX}</span>
            </span>
          </label>
        </form>
        <div className="picker-result">
          <p aria-live="polite" className="picker-line">
            {fit.length
              ? `Pentru ${cups(n)} pe zi, în comodat:`
              : `Sub ${cups(lowest)} pe zi, sunați-ne pentru o recomandare.`}
          </p>
          <ul className="cards">
            {fit.slice(0, SHOWN).map((m) => (
              <MachineCard key={m.slug} machine={m} />
            ))}
          </ul>
          <p>
            {place === 'office' && (
              <>
                Birou mic? <Link href="/espresoare/lavazza-firma">Espresoarele Lavazza Firma</Link> se dau în comodat de la 72 de cafele pe lună.{' '}
              </>
            )}
            <Link href="/espresoare#lista">Toate modelele</Link>
          </p>
          <p className="note">Confirmați consumul minim și condițiile de comodat la telefon.</p>
        </div>
      </div>
    </section>
  )
}
