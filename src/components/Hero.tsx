import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. On the home page a row of garments runs from edge to edge under the text. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const beside = hero.photo && !home && hero.shape !== 'wide'
  return (
    <section className={`hero${home ? ' hero-home' : ''}${beside ? ' hero-beside' : ''}`}>
      <div className="wrap hero-grid">
        <div className="hero-text">
          {hero.parent && (
            <p className="crumb">
              <A href={hero.parent.href}>{hero.parent.label}</A>
            </p>
          )}
          <h1>{joined(hero.title)}</h1>
          {!home && hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          {!home && <Buttons actions={hero.actions} />}
        </div>
        {home && (
          <div className="hero-side">
            <p className="lead">
              <Md>{hero.lead!}</Md>
            </p>
            <Buttons actions={hero.actions} />
          </div>
        )}
        {beside && (
          <div className={`hero-photo${hero.shape === 'portrait' ? ' is-portrait' : ''}`}>
            <Picture eager media={hero.photo!} ratio={hero.shape === 'portrait' ? undefined : 3 / 2} />
          </div>
        )}
      </div>
      {hero.photo && !beside && (
        <div className="wrap hero-wide">
          <Picture eager media={hero.photo} />
        </div>
      )}
      {hero.photos && (
        <div className="hero-strip">
          {hero.photos.map((p) => (
            <Picture eager key={p.id} media={p} ratio={3 / 4} />
          ))}
        </div>
      )}
    </section>
  )
}
