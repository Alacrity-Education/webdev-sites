import React from 'react'
import { joined, Md } from '@/components/Md'
import { Symbol, type SymbolName } from '@/components/Symbol'

type Service = { id: string; symbol: SymbolName; name: string; text: string; facts?: string[] }

/** One row per service: symbol, name, what is done, technical values. */
export const Services: React.FC<{ items: Service[] }> = ({ items }) => (
  <section className="band">
    <div className="wrap">
      <ul className="services">
        {items.map((s) => (
          <li id={s.id} key={s.id}>
            <Symbol name={s.symbol} />
            <div className="service-text">
              <h2>{joined(s.name)}</h2>
              <p>
                <Md>{s.text}</Md>
              </p>
            </div>
            {s.facts && (
              <ul className="service-facts">
                {s.facts.map((f) => (
                  <li key={f}>{joined(f)}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
)
