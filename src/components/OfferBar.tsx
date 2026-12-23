'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { counted, useOfferList } from '@/utilities/offerList'

/** At the bottom of the screen once a product is in the list; leads to the request. */
export function OfferBar() {
  const list = useOfferList()
  const path = usePathname()
  if (!list.length || path.startsWith('/cere-oferta')) return null
  return (
    <div className="offer-bar">
      <Link className="btn" href="/cere-oferta">
        {counted(list.length)} în listă: cereți oferta
      </Link>
    </div>
  )
}
