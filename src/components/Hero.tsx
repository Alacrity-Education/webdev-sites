'use client'
import { useState } from 'react'

import { offerHref, PHONE, services, type LoadId } from '@content/company'

import { nb, telHref } from './Bits'
import { Trailer } from './Loads'

export function Hero() {
  const [id, setId] = useState<LoadId>('utilaje-agricole')
  // The e-mail names a kind of transport only after the visitor has chosen one.
  const [picked, setPicked] = useState(false)
  const chosen = services.find((s) => s.id === id)!
  return (
    <div className="hero">
      <div className="wrap hero-in">
        <div className="hero-text">
          <h1 className="steps"><span>Transport </span><span>la timp!</span></h1>
          <p className="hero-lead">Tyrael Spedition transportă mărfuri în țară și în Europa.</p>
          <p className="buttons">
            <a className="btn" href={telHref(PHONE)}>Sunați la {nb(PHONE)}</a>
            <a className="btn btn-line" href={offerHref(picked ? chosen.subject : undefined)}>Cereți o ofertă pe e-mail</a>
          </p>
        </div>
        <Trailer id={id} />
      </div>
      <div className="road">
        <div className="wrap road-in" role="group" aria-label="Ce transportăm">
          {services.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === id} onClick={() => { setId(s.id); setPicked(true) }}>{s.short}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
