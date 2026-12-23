import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import type { Page } from '@/types'
import { Hero, HomeHero } from './Hero'
import { A, joined } from './Md'

export async function RenderPage({ page }: { page: Page }) {
  const { phones, address } = await getContact()
  return (
    <>
      {page.slug === 'home' ? <HomeHero hero={page.hero} /> : <Hero hero={page.hero} />}
      <RenderBlocks blocks={page.layout} />
      {page.offer && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>Cereți o ofertă</h2>
              <p>{joined(address.join(', '))}</p>
            </div>
            <p className="actions">
              <A className="btn btn-white" href="/contact#oferta">
                Ce să scrieți în cerere
              </A>
              <a className="btn btn-line" href={phones[0]!.href}>
                {phones[0]!.label}
              </a>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
