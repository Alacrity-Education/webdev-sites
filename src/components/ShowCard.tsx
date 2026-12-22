import type { Card } from '@/site/show'

import { Photo } from './Parts'

const Missing = ({ what }: { what: string }) => <span className="unknown">{what} nepublicată</span>

export function ShowCard({ card, level = 3 }: { card: Card; level?: 2 | 3 }) {
  const H = level === 2 ? 'h2' : 'h3'
  return (
    <article className="card">
      <div className="card-photo"><Photo photo={card.photo} alt="" /></div>
      <div className="card-text">
        <H><a href={`/spectacole/${card.slug}`}>{card.title}</a></H>
        <p className="card-meta">
          <strong>{card.age ?? <Missing what="vârstă" />}</strong>
          {card.place && <span>{card.place}</span>}
          {card.duration && <span>{card.duration}</span>}
        </p>
      </div>
    </article>
  )
}
