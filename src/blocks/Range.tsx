import React from 'react'
import { Picture } from '@/components/Picture'
import { Symbol, type SymbolName } from '@/components/Symbol'
import type { Media } from '@/types'

/** One kind of parts: its brands, and photos if the company shows any. */
export const Range: React.FC<{ id: string; symbol: SymbolName; title: string; brands: string[]; photos?: Media[] }> = ({ id, symbol, title, brands, photos }) => (
  <section className="band range" id={id}>
    <div className="wrap">
      <div className="range-head">
        <Symbol name={symbol} />
        <h2>{title}</h2>
      </div>
      <ul className="range-brands">
        {brands.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {photos && (
        <div className="range-photos">
          {photos.map((p) => (
            <Picture key={p.id} media={p} />
          ))}
        </div>
      )}
    </div>
  </section>
)
