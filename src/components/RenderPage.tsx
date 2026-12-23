import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { OfferData, Page } from '@/types'
import { Hero } from './Hero'
import { Offer } from './Offer'

const GENERAL: OfferData = { subject: 'Cerere de ofertă', fields: ['Produsul sau lucrarea', 'Cantitatea', 'Localitatea'] }

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    <Hero hero={page.hero} home={home} />
    <RenderBlocks blocks={page.layout} />
    <Offer {...(page.offer ?? GENERAL)} />
  </>
)
