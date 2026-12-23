import Link from 'next/link'
import React from 'react'
import { getServices } from '@/data/site'
import type { Hero as HeroData } from '@/types'
import { Cross } from './Mark'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

export const Hero = async ({ hero }: { hero: HeroData }) => {
  const services = hero.services ? await getServices() : []
  return (
    <section className={services.length ? 'page-head front' : 'page-head'}>
      <div className="wrap">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          <div className="hero-more">
            {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
            <Buttons actions={hero.actions} />
          </div>
        </div>
        {hero.image && (
          <div className="front-panel">
            <Picture eager media={hero.image} />
            <nav aria-label="Servicii">
              <ul>
                {services.map((s) => (
                  <li key={s.id}>
                    <Link href={`/despre-noi#${s.id}`}>
                      <Cross />
                      <span>
                        <strong>{s.title}</strong> <span className="who">{joined(s.short)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </div>
    </section>
  )
}
