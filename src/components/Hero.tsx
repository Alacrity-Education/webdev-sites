import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'
import { ProductRow } from './ProductRow'

/** First screen: the row of products on the front page, a photo or only text on the others. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const title = <h1>{joined(hero.title)}</h1>
  const rest = (
    <>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </>
  )
  if (home)
    return (
      <section className="hero-home">
        <div className="wrap">
          {title}
          <div className="hero-text">{rest}</div>
        </div>
        <ProductRow />
      </section>
    )
  return (
    <section className={`hero wrap${hero.photo ? ' hero-split' : ''}`}>
      <div className="hero-text">
        {title}
        {rest}
      </div>
      {hero.photo && (
        <figure>
          <Picture eager media={hero.photo.image} />
          <figcaption>{hero.photo.caption}</figcaption>
        </figure>
      )}
    </section>
  )
}
