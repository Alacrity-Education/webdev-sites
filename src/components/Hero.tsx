'use client'
import { useState } from 'react'

import { offerHref, services, type LoadId } from '@content/company'

import { CallButton } from './Bits'
import { LoadPicture } from './Loads'

export function Hero() {
  const [id, setId] = useState<LoadId>('utilaje-agricole')
  // The e-mail names a kind of transport only after the visitor has chosen one.
  const [picked, setPicked] = useState(false)
  const chosen = services.find((s) => s.id === id)!
  return (
    <div className="wrap hero">
      <div className="hero-text">
        <h1>Transport la timp!</h1>
        <p className="lead">Tyrael Spedition transportă mărfuri în țară și în Europa.</p>
      </div>
      <div className="hero-picture"><LoadPicture id={id} /></div>
      <div className="hero-choice">
        <h2 id="ce">Ce transportăm</h2>
        <div role="group" aria-labelledby="ce">
          {services.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === id} onClick={() => { setId(s.id); setPicked(true) }}>{s.short}</button>
          ))}
        </div>
        <p className="buttons"><CallButton /><a className="btn btn-line" href={offerHref(picked ? chosen.subject : undefined)}>Cereți o ofertă pe e-mail</a></p>
      </div>
    </div>
  )
}
