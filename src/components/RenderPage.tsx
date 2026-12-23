import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getContact } from '@/data/site'
import type { Page } from '@/types'
import { Hero } from './Hero'
import { Buttons } from './Md'

export async function RenderPage({ page }: { page: Page }) {
  const [showroom, office] = (await getContact()).places
  return (
    <>
      <Hero hero={page.hero} home={page.slug === 'home'} />
      <RenderBlocks blocks={page.layout} />
      {page.ask && (
        <section className="ask">
          <div className="wrap">
            <div>
              <h2>Vreți o ofertă?</h2>
              <p>Sunați-ne sau scrieți-ne ce vă trebuie. Venim gratuit la dumneavoastră acasă pentru măsurători.</p>
            </div>
            <Buttons
              actions={[
                { label: showroom.phone.label, href: showroom.phone.href },
                { label: office.phone.label, href: office.phone.href },
                { label: 'Ce să ne scrieți', href: '/contact#oferta' },
              ]}
            />
          </div>
        </section>
      )}
    </>
  )
}
