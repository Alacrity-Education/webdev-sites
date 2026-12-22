'use client'

import React, { useId, useMemo, useRef, useState } from 'react'

import { loturi, simplu, type Lot } from './date'
import { A, Lipsa, tipo } from './Text'

type Loc = { nume: string; cheie: string; urban: boolean; lot: Lot; zona: Lot['zone'][number] }

const toate: Loc[] = loturi
  .flatMap((lot) =>
    lot.zone.flatMap((zona) =>
      zona.localitati.map(({ nume, urban }) => ({ nume, urban, cheie: simplu(nume), lot, zona })),
    ),
  )
  .sort((a, b) => a.nume.localeCompare(b.nume, 'ro'))

/** Type a town, get its operator, tariff and phone numbers. Works without diacritics. */
export const Cauta: React.FC = () => {
  const id = useId()
  const camp = useRef<HTMLInputElement>(null)
  const [text, setText] = useState('')
  const [ales, setAles] = useState<Loc | null>(null)
  const q = simplu(text)
  const gasite = useMemo(
    () =>
      q
        ? [...toate.filter((l) => l.cheie.startsWith(q)), ...toate.filter((l) => !l.cheie.startsWith(q) && l.cheie.includes(q))].slice(0, 6)
        : [],
    [q],
  )
  const alege = (l: Loc) => {
    setAles(l)
    setText(l.nume)
  }
  return (
    <div className="cauta">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          if (gasite[0]) alege(gasite[0])
          else camp.current?.focus()
        }}
      >
        <label htmlFor={id}>Municipiul, orașul sau comuna ta</label>
        <div className="cauta-rand">
          <input
            ref={camp}
            id={id}
            type="search"
            autoComplete="off"
            placeholder="de exemplu, Florești"
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setAles(null)
            }}
          />
          <button type="submit" className="buton">Caută</button>
        </div>
      </form>
      <div aria-live="polite">
        {!ales && q && gasite.length > 0 && (
          <ul className="cauta-lista">
            {gasite.map((l) => (
              <li key={l.nume}>
                <button type="button" onClick={() => alege(l)}>
                  {l.nume} <span>{tipo(`lotul ${l.lot.nr}`)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {!ales && q && !gasite.length && (
          <p className="cauta-nimic">Nu găsim „{text.trim()}”. Pentru un sat, scrie numele comunei de care aparține.</p>
        )}
        {ales && <Rezultat loc={ales} />}
      </div>
    </div>
  )
}

const Rezultat: React.FC<{ loc: Loc }> = ({ loc: { nume, urban, lot, zona } }) => {
  const t = urban ? lot.urban : lot.rural
  const cluj = nume === 'Cluj-Napoca'
  return (
    <div className="rezultat">
      <h2>{tipo(nume)}: Supercom S.A.</h2>
      <p>{tipo(`Lotul ${lot.nr}, zona ${zona.nr} ${zona.nume}, tarif pentru mediul ${urban ? 'urban' : 'rural'}.`)}</p>
      <dl>
        <div><dt>Hârtie, metal, plastic, sticlă</dt><dd>{t.reciclabile} lei</dd></div>
        <div><dt>Rezidual și altele</dt><dd>{t.rezidual} lei</dd></div>
      </dl>
      <p className="mic">
        {tipo('Pe persoană, pe lună, fără TVA. ')}
        <A href={lot.hotarare.url}>{tipo(`Hotărârea nr. ${lot.hotarare.nr} din 19 februarie 2026`)}</A>.{' '}
        {tipo('Dacă localitatea plătește prin taxă, suma o stabilește consiliul local. ')}
        {tipo('Tarifele operatorului se ajustează de la 1 ianuarie 2027. ')}
        <A href="/tarife">Detalii despre tarife</A>
      </p>
      {cluj && <p>Dispecerat Supercom: <a href="tel:0264954">0264 954</a></p>}
      <p>Sesizări la asociație: <a href="tel:+40770247631">0770 247 631</a></p>
      <p><Lipsa>{cluj ? 'zilele de colectare' : 'zilele de colectare și telefonul local al operatorului'}</Lipsa></p>
    </div>
  )
}
