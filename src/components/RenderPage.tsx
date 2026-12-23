import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Offer } from '@/blocks/Offer'
import { getGlobal } from '@/data/site'
import { Hero } from './Hero'

type OfferData = React.ComponentProps<typeof Offer>

/** Every inner page ends with the telephone numbers. The home page has its own, longer version. */
export async function RenderPage({ page }: { page: Page }) {
  const offer = await getGlobal<OfferData>('offer')
  return (
    <>
      <Hero hero={page.hero} />
      <RenderBlocks blocks={page.layout} />
      {!['home', 'contact'].includes(page.slug) && <Offer {...offer} />}
    </>
  )
}
