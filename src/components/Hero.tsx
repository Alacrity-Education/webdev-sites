import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** First screen. With a photo: a charcoal panel, a red edge, then the photo, like a board with its edging. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.image ? 'hero' : 'page-head wrap'}>
    <div className="hero-text">
      {hero.parent && (
        <p className="crumb">
          <Link href={hero.parent.href}>{hero.parent.label}</Link>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && <Picture className="hero-image" media={hero.image} priority />}
  </section>
)
