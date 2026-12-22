import React from 'react'
import type { Hero } from './types'
import { Actions, Inline, keep } from './ui'

const PHOTO = '/images/hranitoare-iarna'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  const words = (
    <>
      <h1>{keep(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Inline text={hero.lead} />
        </p>
      )}
      <Actions links={hero.links} />
    </>
  )
  if (hero.type !== 'home')
    return (
      <section className="hero">
        <div className="wrap">{words}</div>
      </section>
    )
  return (
    <section className="hero hero-home">
      <div className="wrap">
        <div className="hero-words">{words}</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="hero-photo"
        src={`${PHOTO}-1000.webp`}
        srcSet={`${PHOTO}-640.webp 640w, ${PHOTO}-1000.webp 1000w, ${PHOTO}-1600.webp 1600w`}
        sizes="(min-width: 860px) 62vw, 100vw"
        width={1600}
        height={1200}
        fetchPriority="high"
        alt="Hrănitoare de lemn plină cu fân, într-o pădure acoperită de zăpadă"
      />
    </section>
  )
}
