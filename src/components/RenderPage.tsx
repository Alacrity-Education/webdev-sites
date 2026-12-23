import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { Buttons } from './Md'

export async function RenderPage({ page }: { page: Page }) {
  const c = await getContact()
  return (
    <>
      <Hero hero={page.hero} home={page.slug === 'home'} />
      <RenderBlocks blocks={page.layout} />
      {page.ask && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>Cereți o ofertă gratuită</h2>
              <p>Înainte de comandă confirmăm seriile, culorile și termenul disponibile acum, precum și condițiile de garanție.</p>
            </div>
            <Buttons
              actions={[
                { label: 'Cerere ofertă', href: '/cerere-oferta' },
                { label: c.phone.label, href: c.phone.href },
              ]}
            />
          </div>
        </section>
      )}
    </>
  )
}
