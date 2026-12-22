import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Md } from './Md'
import { Picture } from './Picture'

export const Hero: React.FC<{ hero: HeroData; children?: React.ReactNode }> = ({ hero, children }) => (
  <section className={`hero hero-${hero.type}`}>
    {hero.image && (
      <div className="hero-image">
        <Picture media={hero.image} priority focus={hero.focus} />
        {hero.image.credit && <p className="credit">Foto: {hero.image.credit}</p>}
      </div>
    )}
    <div className="wrap hero-text">
      <h1>{hero.title}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      {!!hero.actions?.length && (
        <p className="actions">
          {hero.actions.map((a, i) => (
            <A key={a.href} href={a.href} className={`arrow ${i ? 'arrow-line' : 'arrow-smile'}`}>
              {a.label}
            </A>
          ))}
        </p>
      )}
      {children}
    </div>
  </section>
)
