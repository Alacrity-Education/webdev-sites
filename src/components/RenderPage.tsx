import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { A } from './Md'

export async function RenderPage({ page }: { page: Page }) {
  const { phones } = await getContact()
  return (
    <>
      <Hero hero={page.hero} home={page.slug === 'home'} />
      <RenderBlocks blocks={page.layout} />
      {page.ask && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>Cereți o ofertă</h2>
              <p>Spuneți ce produs doriți, ce dimensiuni are golul și în ce localitate se face montajul. Prețul, sistemul și culorile disponibile se confirmă la telefon.</p>
            </div>
            <p className="actions">
              <a className="btn" href={phones[0]!.href}>
                {phones[0]!.label}
              </a>
              <A className="btn btn-line" href="/contact#oferta">
                Ce trebuie să spuneți
              </A>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
