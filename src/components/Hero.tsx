import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** Page heading. The home page adds one wide photo under it. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.image ? 'hero' : 'page-head'}>
    <div className="wrap hero-text">
      <div>
        {hero.parent && (
          <p className="crumb">
            <Link href={hero.parent.href}>{hero.parent.label}</Link>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
      </div>
      {(hero.lead || hero.actions) && (
        <div>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} />
        </div>
      )}
    </div>
    {hero.image && <Picture className="hero-image" media={hero.image} priority />}
  </section>
)
