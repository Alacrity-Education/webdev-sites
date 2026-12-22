import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** Top of a page. The home page adds one wide photo of a finished work, with a slab that names it. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) =>
  hero.image ? (
    <section className="hero wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        <div>
          <p className="lead">{hero.lead}</p>
          <Buttons actions={hero.actions} />
        </div>
      </div>
      <figure className="hero-figure">
        <Picture className="hero-image" media={hero.image} priority />
        {hero.caption && (
          <figcaption>
            <Link href={hero.caption.href}>{hero.caption.label}</Link>
            <span>{hero.caption.note}</span>
          </figcaption>
        )}
      </figure>
    </section>
  ) : (
    <section className="page-head wrap">
      {hero.parent && (
        <p className="crumb">
          <Link href={hero.parent.href}>{hero.parent.label}</Link>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </section>
  )
