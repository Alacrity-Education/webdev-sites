'use client'
import React, { useState } from 'react'

const CODES = [
  { name: 'EAN-13', digits: 12 },
  { name: 'EAN-8', digits: 7 },
  { name: 'UPC-A', digits: 11 },
  { name: 'ITF-14', digits: 13 },
]
/** All four codes weigh the digits 3, 1, 3, 1… from the right and round the sum up to a multiple of ten. */
const check = (s: string) => (10 - ([...s].reverse().reduce((sum, d, i) => sum + Number(d) * (i % 2 ? 1 : 3), 0) % 10)) % 10

export const CheckDigit: React.FC = () => {
  const [code, setCode] = useState(CODES[0]!)
  const [text, setText] = useState('')
  const digits = text.replace(/[\s.-]/g, '')
  const bad = /\D/.test(digits)
  const left = code.digits - digits.length
  const done = !bad && left === 0
  return (
    <form className="check" onSubmit={(e) => e.preventDefault()}>
      <fieldset>
        <legend>Tipul codului de bare</legend>
        {CODES.map((c) => (
          <label key={c.name}>
            <input checked={c === code} name="cod" onChange={() => setCode(c)} type="radio" />
            <span>{c.name}</span>
          </label>
        ))}
      </fieldset>
      <p>
        <label htmlFor="cifre">Primele {code.digits} cifre, fără cifra de control</label>
        <input autoComplete="off" id="cifre" inputMode="numeric" onChange={(e) => setText(e.target.value)} value={text} />
      </p>
      <output aria-live="polite" htmlFor="cifre">
        {!digits ? (
          'Rezultatul apare aici.'
        ) : bad ? (
          'Folosiți numai cifre.'
        ) : left > 0 ? (
          `Mai ${left === 1 ? 'este o cifră' : `sunt ${left} cifre`} de introdus.`
        ) : left < 0 ? (
          `Codul are ${-left === 1 ? 'o cifră' : `${-left} cifre`} în plus.`
        ) : (
          <>
            Cifra de control este <strong>{check(digits)}</strong>. Codul complet: <strong>{digits + (done ? check(digits) : '')}</strong>
          </>
        )}
      </output>
    </form>
  )
}
