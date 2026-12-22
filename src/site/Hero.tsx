import React from 'react'
import { Hora } from './Hora'
import type { Hero } from './types'
import { A, Actions, Inline, Picture, tidy } from './ui'

export const PageHero: React.FC<{ hero: Hero; children?: React.ReactNode }> = ({ hero, children }) => {
  if (hero.type === 'home')
    return (
      <section className="hero-home">
        <div className="panel">
          <Hora />
          <h1>
            Muzeul de Istorie <span>„Paul Păltănea”</span> Galați
          </h1>
          <p>{tidy(hero.lead ?? '')}</p>
          <Actions links={hero.links} />
        </div>
        <figure>
          <Picture image={hero.image!} eager sizes="(min-width: 900px) 60vw, 100vw" />
          <figcaption>{hero.caption}</figcaption>
        </figure>
      </section>
    )
  return (
    <section className={`wrap hero${hero.image ? ' has-image' : ''}`}>
      <div>
        {hero.crumb && (
          <p className="crumb">
            <A href={hero.crumb.href}>{hero.crumb.label}</A>
          </p>
        )}
        <h1>{tidy(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        {children}
        <Actions links={hero.links} />
      </div>
      {hero.image && (
        <figure style={{ maxWidth: hero.image.width }}>
          <Picture image={hero.image} eager sizes="(min-width: 900px) 40rem, 100vw" />
          {hero.caption && <figcaption>{tidy(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
}
