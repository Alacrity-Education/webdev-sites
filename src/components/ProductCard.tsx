import React from 'react'

export type Card = { href: string; code: string; name: string; sub?: string; cls?: string; img?: { url: string; width: number; height: number }; noPhoto?: string; hay?: string; kind?: string }

/** The one card of the site: photo on white, code, name, kind. The whole card is the link. */
export const ProductCard: React.FC<{ card: Card; h?: 'h2' | 'h3' }> = ({ card, h: H = 'h3' }) => (
  <li className="card">
    <span className="card-photo">
      {card.img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" decoding="async" height={card.img.height} loading="lazy" src={card.img.url} width={card.img.width} />
      ) : (
        <span className="no-photo">{card.noPhoto}</span>
      )}
    </span>
    <H>
      <a href={card.href}>
        {card.code && <span className="code">{card.code}</span>} {card.name}
      </a>
    </H>
    {(card.sub || card.cls) && (
      <p className="card-sub">
        {card.sub}
        {card.cls && <span className="cls">{card.cls}</span>}
      </p>
    )}
  </li>
)
