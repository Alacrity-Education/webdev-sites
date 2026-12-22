import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page: a flat green panel with the title and, where there is one, a photo beside it. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${hero.image ? ' hero-photo' : ''}${home ? ' hero-home' : ''}`}>
    <div className="hero-text">
      <div>
        {hero.parent && (
          <p className="crumb">
            <Link href={hero.parent.href}>{hero.parent.label}</Link>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.image && (
      <div className="hero-image">
        <Picture focus={hero.focus} media={hero.image} priority />
      </div>
    )}
  </section>
)
