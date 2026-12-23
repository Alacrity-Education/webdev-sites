import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import type { Page } from '@/types'
import { Hero, HomeHero } from './Hero'
import { A } from './Md'

export async function RenderPage({ page }: { page: Page }) {
  const { showroom } = await getContact()
  return (
    <>
      {page.slug === 'home' ? <HomeHero hero={page.hero} /> : <Hero hero={page.hero} />}
      <RenderBlocks blocks={page.layout} />
      {page.offer && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>Cereți o ofertă</h2>
              <p>Pregătiți dimensiunile, numărul de bucăți, culoarea și tipul de sticlă.</p>
            </div>
            <p className="actions">
              <A className="btn" href="/cerere-de-oferta">
                Cerere de ofertă
              </A>
              <a className="btn btn-line" href={showroom.phones[0]!.href}>
                {showroom.phones[0]!.label}
              </a>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
