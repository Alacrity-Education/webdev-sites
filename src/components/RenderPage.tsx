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
              <h2>Cât costă fereastra dumneavoastră?</h2>
              <p>Întrebați prețul la telefon sau cereți o ofertă pe e-mail.</p>
            </div>
            <Buttons
              actions={[
                { label: `Sunați ${c.phone.label}`, href: c.phone.href },
                { label: 'Cereți o ofertă', href: '/contact#oferta' },
              ]}
            />
          </div>
        </section>
      )}
    </>
  )
}
