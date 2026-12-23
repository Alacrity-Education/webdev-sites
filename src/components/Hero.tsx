import React from 'react'
import { getGlobal } from '@/data/site'
import type { Hero as HeroData, Range } from '@/types'
import { A, Buttons, joined, Md } from './Md'

/* eslint-disable @next/next/no-img-element */

/** The whole range side by side on the logo's blue; every product leads to its page. */
const Shelf: React.FC = async () => {
  const { items } = await getGlobal<Range>('range')
  return (
    <div className="shelf">
      <ul className="wrap">
        {items.map((i) => (
          <li key={i.name}>
            <A href={i.href}>
              <img alt="" height={400} src={i.drawing} width={400} />
              <strong>{joined(i.name)}</strong>
              <span>{joined(i.note)}</span>
            </A>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** First screen of every page: text alone, text above the range, or picture and text side by side. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const picture = hero.drawing || hero.photo
  return (
    <section className={`hero${hero.shelf ? ' hero-home' : ''}${picture ? ' hero-picture' : ''}`}>
      <div className="wrap">
        {hero.drawing && <img alt="" className="picture" height={400} src={hero.drawing} width={400} />}
        {hero.photo && <img alt={hero.photo.alt} className="picture photo" height={hero.photo.height} src={hero.photo.url} width={hero.photo.width} />}
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          {hero.price && (
            <div className="price">
              <p>{hero.price.value}</p>
              <p>{joined(hero.price.note)}</p>
            </div>
          )}
          <Buttons actions={hero.actions} />
          {hero.sample && (
            <figure className="sample">
              <img alt={hero.sample.photo.alt} height={hero.sample.photo.height} src={hero.sample.photo.url} width={hero.sample.photo.width} />
              <figcaption>
                <Md>{hero.sample.caption}</Md>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
      {hero.shelf && <Shelf />}
    </section>
  )
}
