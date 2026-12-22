import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** A drawing from public/, always decorative. */
export const Drawing: React.FC<{ name: string; priority?: boolean }> = ({ name, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className="drawing" height={360} loading={priority ? 'eager' : 'lazy'} src={`/${name}.svg`} width={600} />
)

/** First screen of every page. On the home page the landscape fills it; elsewhere a small drawing stands beside the text. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const wide = hero.drawing === 'peisaj'
  return (
    <section className={wide ? 'hero hero-wide' : 'hero'}>
      <div className={`wrap${hero.drawing && !wide ? ' hero-side' : ''}`}>
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
        {hero.drawing && !wide && <Drawing name={hero.drawing} priority />}
      </div>
      {wide && (
        <picture>
          <source height={560} media="(max-width: 47.99rem)" srcSet="/peisaj-ingust.svg" width={560} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="landscape" height={640} src="/peisaj.svg" width={1600} />
        </picture>
      )}
    </section>
  )
}
