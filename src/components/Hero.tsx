import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** First screen. On the home page: the title across a white sheet, then a row of furniture the company made. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.images ? 'hero' : 'page-head wrap'}>
    <div className={hero.images ? 'hero-text wrap' : undefined}>
      {hero.parent && (
        <p className="crumb">
          <Link href={hero.parent.href}>{hero.parent.label}</Link>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      <div>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.images && (
      <div className="hero-row">
        {hero.images.map((m) => (
          <Picture key={m.id} media={m} priority />
        ))}
      </div>
    )}
  </section>
)
