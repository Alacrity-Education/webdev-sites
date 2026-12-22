'use client'

import React, { useState } from 'react'

import { CardCerc, type CercScurt } from './CardCerc'

/** Every club by area, with a filter by town. The full list is in the exported HTML. */
export const ToateCercurile: React.FC<{
  cercuri: CercScurt[]
  domenii: { id: string; nume: string }[]
  locuri: { id: string; nume: string }[]
}> = ({ cercuri, domenii, locuri }) => {
  const [loc, setLoc] = useState('')
  const aici = cercuri.filter((c) => !loc || c.loc === loc)
  return (
    <div className="container sectiune">
      <fieldset className="filtru">
        <legend>În ce oraș?</legend>
        {[{ id: '', nume: 'Toate' }, ...locuri].map((l) => (
          <button key={l.id} type="button" aria-pressed={loc === l.id} onClick={() => setLoc(l.id)}>
            {l.nume}
          </button>
        ))}
        <span role="status">{aici.length}{aici.length >= 20 ? ' de' : ''} cercuri</span>
      </fieldset>
      {domenii.map((d) => {
        const grup = aici.filter((c) => c.domeniu === d.id)
        return (
          <section key={d.id} id={d.id} className="grup" hidden={!grup.length}>
            <h2>{d.nume}</h2>
            <ul className="carduri">
              {grup.map((c) => (
                <CardCerc key={c.loc + c.slug} cerc={c} />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
