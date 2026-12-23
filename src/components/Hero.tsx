import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Extinguisher } from './Extinguisher'
import { WAVE } from './Logo'
import { Buttons, joined } from './Md'

/** The front page: the extinguisher behind the wave of the logo. Every other page: a plain title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      {hero.drawing && <Extinguisher />}
    </div>
    {hero.drawing && (
      <svg aria-hidden="true" className="hero-wave" preserveAspectRatio="none" viewBox="258 735 1150 125">
        {/* The lower edge of the swoosh, closed under it: white from there on. */}
        <path d="M258 856C400 830 520 788 640 780 720 775 780 790 860 815 960 845 1080 840 1200 808 1280 790 1340 770 1408 742V880H258Z" fill="#fff" transform="translate(0 -3)" />
        <path d={WAVE} fill="var(--brand)" />
      </svg>
    )}
  </section>
)
