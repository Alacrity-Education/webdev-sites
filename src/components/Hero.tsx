import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/**
 * Front page: the first screen is a print coming out of the machine. The orange arc is the one
 * from the logo; the line under the sheet gives a published dimension. Other pages: title and lead.
 */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </>
  )
  if (!home)
    return (
      <section className="page-head">
        <div className="wrap">{text}</div>
      </section>
    )
  return (
    <section className="print">
      <div className="wrap">
        <div aria-hidden="true" className="beam" />
        <div className="sheet">
          <svg aria-hidden="true" className="arc arc-wide" preserveAspectRatio="none" viewBox="0 0 1200 520">
            <path d="M236 500C96 452 26 372 26 280 26 104 420 24 790 24c176 0 300 18 384 52-96-22-206-32-350-30C500 50 104 136 100 300c-1 76 48 142 136 200Z" />
          </svg>
          <svg aria-hidden="true" className="arc arc-tall" preserveAspectRatio="none" viewBox="0 0 340 120">
            <path d="M46 120C22 108 8 92 8 76 8 36 118 12 226 12c46 0 82 6 104 18-26-7-58-9-94-8C142 25 36 48 36 84c0 14 4 26 10 36Z" />
          </svg>
          <div className="sheet-text">{text}</div>
        </div>
        {hero.measure && (
          <p className="measure">
            <span>
              <strong>{joined(hero.measure[0])}</strong> <Md>{hero.measure[1]}</Md>
            </span>
          </p>
        )}
      </div>
    </section>
  )
}
