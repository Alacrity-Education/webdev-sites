import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Picture } from './Picture'

const Actions: React.FC<{ actions?: HeroData['actions'] }> = ({ actions }) =>
  actions ? (
    <p className="actions">
      {actions.map((a, i) => (
        <a className={i ? 'button button-line' : 'button'} href={a.href} key={a.href}>
          {a.label}
        </a>
      ))}
    </p>
  ) : null

/** The front page has a photo beside a flat blue area; the other pages a plain title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) =>
  hero.home && hero.image ? (
    <section className="hero">
      <div className="hero-text">
        <h1>{hero.title}</h1>
        <p className="lead">{hero.lead}</p>
        <Actions actions={hero.actions} />
      </div>
      <Picture media={hero.image} priority />
    </section>
  ) : (
    <section className="page-head">
      <div className="wrap">
        <h1>{hero.title}</h1>
        {hero.lead && <p className="lead">{hero.lead}</p>}
        <Actions actions={hero.actions} />
      </div>
    </section>
  )
