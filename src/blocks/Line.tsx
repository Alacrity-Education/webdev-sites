import React from 'react'
import { A, joined } from '@/components/Md'
import { Symbol, type SymbolName } from '@/components/Symbol'

type Stop = { symbol: SymbolName; name: string; text: string; href: string }

/** The services as stops on one conductor, from the network to the wiring in the building. */
export const Line: React.FC<{ title: string; items: Stop[] }> = ({ title, items }) => (
  <section className="line-band" id="servicii">
    <div className="wrap">
      <h2>{joined(title)}</h2>
      <ol className="line">
        {items.map((s) => (
          <li key={s.name}>
            <Symbol name={s.symbol} />
            <div>
              <h3>
                <A href={s.href}>{joined(s.name)}</A>
              </h3>
              <p>{joined(s.text)}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
