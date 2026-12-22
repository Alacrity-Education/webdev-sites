import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, Md, joined } from './Md'

/** With a photo: a flat blue panel beside it. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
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
  if (!hero.image)
    return (
      <section className="page-head">
        <div className="wrap">{text}</div>
      </section>
    )
  const { image: m } = hero
  return (
    <>
      <section className="hero">
        <div className="hero-text">{text}</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={m.alt} className="hero-image" fetchPriority="high" height={m.height} src={m.url} width={m.width} />
      </section>
      <div aria-hidden="true" className="tape" />
    </>
  )
}
