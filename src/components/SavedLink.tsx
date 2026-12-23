'use client'
import Link from 'next/link'
import { Star } from './OfferCard'
import { useSaved } from './saved'

/** The star in the bar; in the phone menu it has its name beside it. */
export const SavedLink = () => {
  const n = useSaved().length
  return (
    <Link className="saved-link" href="/oferte-salvate" title="Oferte salvate">
      <Star on={n > 0} />
      <span className="saved-name">Oferte salvate</span>
      {n > 0 && <span className="saved-count">{n}</span>}
    </Link>
  )
}
