import React from 'react'
import { getFinishes } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { FinishPicker } from './FinishPicker'
import { A, Buttons, joined, Md } from './Md'

/** The first screen of the home page, with the finishes, or the head of an inner page. */
export async function Hero({ hero }: { hero: HeroData }) {
  const text = (
    <>
      {hero.parent && (
        <p className="crumb">
          <A href={hero.parent.href}>{hero.parent.label}</A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </>
  )
  if (!hero.finishes) return <div className="wrap page-head">{text}</div>
  return (
    <div className="hero">
      <div className="wrap">
        <div className="hero-text">{text}</div>
        <FinishPicker finishes={await getFinishes()} />
      </div>
    </div>
  )
}
