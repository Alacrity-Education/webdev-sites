import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/**
 * First screen. On the home page the photo of the ploughing stands with its lower edge in a flat
 * band of soil brown, which carries the company's three activities. The other pages have the title
 * alone.
 */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </>
  )
  if (!home)
    return (
      <section className="hero-bar">
        <div className="wrap">{text}</div>
      </section>
    )
  return (
    <section className="hero-home">
      <div className="hero-sky">
        <div className="wrap hero-row">
          <div className="hero-text">{text}</div>
          {hero.image && <Picture className="hero-photo" media={hero.image} priority />}
        </div>
      </div>
      <div className="hero-soil">
        <ul className="wrap activities">
          {hero.activities?.map((a) => (
            <li key={a.href}>
              <h2>
                <Link href={a.href}>{a.title}</Link>
              </h2>
              <p>{joined(a.text)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
