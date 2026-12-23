import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import type { Page } from '@/types'
import { Hero, HomeHero } from './Hero'
import { A } from './Md'

export async function RenderPage({ page }: { page: Page }) {
  const { phones } = await getContact()
  return (
    <>
      {page.slug === 'home' ? <HomeHero hero={page.hero} /> : <Hero hero={page.hero} />}
      <RenderBlocks blocks={page.layout} />
      {page.offer && (
        <section className="ask">
          <div className="wrap">
            <h2>Aveți dimensiunile? Cereți o ofertă.</h2>
            <p className="actions">
              <A className="btn btn-dark" href="/contact#oferta">
                Ce să scrieți în cerere
              </A>
              {phones.map((t) => (
                <a className="btn btn-line" href={t.href} key={t.href}>
                  {t.label}
                </a>
              ))}
            </p>
          </div>
        </section>
      )}
    </>
  )
}
