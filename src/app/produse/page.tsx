import type { Metadata } from 'next'
import React from 'react'
import { Categories } from '@/components/Categories'
import { FinderBlock } from '@/components/FinderBlock'
import { PageHead } from '@/components/RenderPage'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = pageMetadata({
  slug: 'produse',
  title: 'Produse',
  meta: { description: 'Robineți cu sferă, cu sertar, cu ventil, de reținere și clapă fluture, acționări, instrumentație, echipamente de siguranță și de conductă.' },
})

export default function Products() {
  return (
    <>
      <PageHead hero={{ title: 'Produse', lead: 'Opt grupe de robineți, acționări și echipamente pentru conducte.' }} />
      <div className="band">
        <div className="wrap">
          <Categories level="h2" />
        </div>
      </div>
      <div className="band band-finder">
        <div className="wrap">
          <FinderBlock />
        </div>
      </div>
    </>
  )
}
