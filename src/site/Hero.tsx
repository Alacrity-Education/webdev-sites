import React from 'react'
import { describe } from './describe'
import { Status } from './Office'
import type { Fund, Hero } from './types'
import { Actions, Inline, Picture, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero; fund: Fund }> = ({ hero, fund }) =>
  hero.type === 'home' ? (
    <section className="hero hero-home">
      <div className="wrap">
        <div className="hero-text">
          <h1>{keep(hero.title)}</h1>
          <p className="lead">{keep(hero.lead ?? '')}</p>
          <dl className="first-facts">
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href={fund.contact.phoneHref}>{fund.contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Program cu publicul</dt>
              <dd>{describe(fund.hours)}</dd>
            </div>
          </dl>
          <Status hours={fund.hours} />
        </div>
        {hero.image && <Picture image={hero.image} eager />}
      </div>
    </section>
  ) : (
    <section className="hero">
      <div className="wrap">
        {hero.group && <p className="group">{keep(hero.group)}</p>}
        <h1>{keep(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        <Actions links={hero.links} />
      </div>
    </section>
  )
