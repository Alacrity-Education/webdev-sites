import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The first screen of the home page, with the woven broom, or the head of an inner page. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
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
  if (!hero.photo) return <div className="wrap page-head">{text}</div>
  return (
    <div className="hero">
      <div className="hero-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Mătură cu mânerul împletit din paie și ață neagră"
          fetchPriority="high"
          height={1700}
          sizes="(min-width: 56rem) 58vw, 100vw"
          src="/images/impletitura-1200.webp"
          srcSet="/images/impletitura-700.webp 700w, /images/impletitura-1200.webp 1200w, /images/impletitura-1612.webp 1612w"
          width={1612}
        />
      </div>
      <div className="wrap">
        <div className="hero-text">{text}</div>
      </div>
    </div>
  )
}
