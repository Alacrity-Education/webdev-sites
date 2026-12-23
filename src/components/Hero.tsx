import React from 'react'
import { getCases } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined } from './Md'
import { Photo } from './Photo'
import { TeethRow } from './TeethRow'

/** The front page has a dark first screen with a photo of one case and its teeth; every other page a plain title. */
export const Hero: React.FC<{ hero: HeroData }> = async ({ hero }) => {
  const shown = hero.caseNo ? (await getCases()).cases.find((c) => c.n === hero.caseNo) : undefined
  return (
    <section className={hero.photo ? 'hero' : 'page-head'}>
      {hero.photo && <Photo className="hero-photo" eager photo={hero.photo} />}
      <div className="wrap">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} />
          {hero.jump && (
            <nav aria-label="Pe această pagină" className="jump">
              {hero.jump.map((j) => (
                <a href={j.href} key={j.href}>
                  {j.label}
                </a>
              ))}
            </nav>
          )}
          {shown && (
            <div className="hero-case">
              <TeethRow teeth={shown.teeth} />
              <p>
                În fotografie: <A href={`/cazuistica#caz-${shown.n}`}>{joined(shown.title)}</A>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
