import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Framed, Picture } from './Picture'

/** First screen. Home: a title over three equal entries, one for each line of business.
 *  Inner pages: the title, with a photo or a list of services beside it. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
    <div className="hero-text">
      {hero.motto && (
        <p className="motto" lang="en">
          {hero.motto}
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
  )
  if (hero.doors)
    return (
      <section className="wrap home-first">
        {text}
        <ul className="doors">
          {hero.doors.map((d) => (
            <li key={d.href}>
              <Framed photo={d.photo} priority />
              <h2>
                <Link href={d.href}>{d.label}</Link>
              </h2>
              <p>{joined(d.text)}</p>
            </li>
          ))}
        </ul>
      </section>
    )
  if (!hero.photo && !hero.list) return <section className="wrap hero-plain">{text}</section>
  return (
    <section className={hero.wide ? 'wrap hero-side hero-wide' : 'wrap hero-side'}>
      {text}
      {hero.photo && (hero.wide ? <Picture media={hero.photo.image} priority sizes="(min-width: 60rem) 44rem, 100vw" /> : <Framed photo={hero.photo} priority />)}
      {hero.list && (
        <ul className="ticks">
          {hero.list.map((l) => (
            <li key={l}>
              <Md>{l}</Md>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
