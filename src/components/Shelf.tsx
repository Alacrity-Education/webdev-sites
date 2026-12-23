import React from 'react'
import { CATALOG, categoryPath, sizeOf } from '@/catalog'
import type { Lang } from '@/i18n'

/** Every category as the container it is sold in, on one line of adhesive. */
export const Shelf: React.FC<{ lang: Lang }> = ({ lang }) => (
  <ul className="shelf" style={{ '--n': CATALOG[lang].length } as React.CSSProperties}>
    {CATALOG[lang].map((c) => (
      <li key={c.key}>
        <a href={categoryPath(lang, c)}>
          <span className="shelf-item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={200} src={`/desene/${c.key}.svg`} width={120} />
          </span>
          <span className="shelf-name">{c.name}</span>
          <span className="shelf-count">{sizeOf(c)}</span>
        </a>
      </li>
    ))}
  </ul>
)
