'use client'

import React, { useId, useMemo, useRef, useState } from 'react'

import { simplu, zone, type Zona } from './date'
import { A, Lipsa, tipo } from './Text'

type Loc = { nume: string; cheie: string; urban: boolean; zona: Zona }

const toate: Loc[] = zone
  .flatMap((zona) => zona.localitati.map(({ nume, urban }) => ({ nume, urban, cheie: simplu(nume), zona })))
  .sort((a, b) => a.nume.localeCompare(b.nume, 'ro'))

/** Type a town, get its operator and what the regulation says for it. Works without diacritics. */
export const Cauta: React.FC = () => {
  const id = useId()
  const camp = useRef<HTMLInputElement>(null)
  const lista = useRef<HTMLUListElement>(null)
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
          // Only an exact name or a single match is chosen; otherwise the list stays, to choose from
          const una = gasite.find((l) => l.cheie === q) ?? (gasite.length === 1 ? gasite[0] : undefined)
          if (una) alege(una)
          else (lista.current?.querySelector('button') ?? camp.current)?.focus()
        }}
      >
        <label htmlFor={id}>Cine colectează deșeurile în localitatea ta?</label>
        <div className="cauta-rand">
          <input
            ref={camp}
            id={id}
            type="search"
            autoComplete="off"
            placeholder="Municipiu, oraș sau comună"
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
          <ul ref={lista} className="cauta-lista">
            {gasite.map((l) => (
              <li key={l.nume}>
                <button type="button" onClick={() => alege(l)}>
                  {l.nume} <span>{tipo(`zona ${l.zona.nr}`)}</span>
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

const Rezultat: React.FC<{ loc: Loc }> = ({ loc: { nume, urban, zona } }) => {
  const iasi = nume === 'Iași'
  return (
    <div className="rezultat">
      <h2>{tipo(nume)}: {iasi ? 'Salubris SA' : 'Girexim Universal SA'}{zona.nr === 4 && ', de confirmat'}</h2>
      <p>
        {iasi
          ? tipo('Operatorul municipiului Iași, numit astfel și în hotărârea din 20 noiembrie 2025. ')
          : tipo('Operatorul contractului județean nr. 357/30.10.2018, numit astfel și în hotărârea din 20 noiembrie 2025. ')}
        <A href="/operator">Detalii despre operatori</A>
      </p>
      <dl>
        <div><dt>Zona de colectare</dt><dd>{tipo(`Zona ${zona.nr} ${zona.nume}`)}</dd></div>
        <div><dt>Deșeuri reziduale</dt><dd>{urban ? tipo('cel puțin 104 ridicări pe an la bloc, 52 la casă') : tipo('cel puțin 52 de ridicări pe an')}</dd></div>
        <div><dt>Hârtie, plastic și metal</dt><dd>{tipo('cel puțin câte 24 de ridicări pe an')}</dd></div>
        <div><dt>Sticlă</dt><dd>{tipo('cel puțin 6 ridicări pe an')}</dd></div>
      </dl>
      <p className="mic">Zona și ridicările: regulamentul de salubrizare actualizat în decembrie 2017.</p>
      {zona.nr === 4 && <p><Lipsa>confirmarea operatorului pentru zona 4 Hârlău, descrisă în regulament ca sistem independent, integrat în cel județean</Lipsa></p>}
      <p><Lipsa>zilele de colectare și telefonul operatorului</Lipsa></p>
    </div>
  )
}
