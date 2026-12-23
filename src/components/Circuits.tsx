import Link from 'next/link'
import React from 'react'
import type { Service } from '@/types'
import { joined } from './Md'
import { Breaker, Sym, Transformer } from './Symbols'

/** The supply: medium voltage in, transformer, main breaker, down to the green bar. */
export const Supply: React.FC = () => (
  <div aria-hidden="true" className="supply">
    <i className="wire" />
    <Transformer />
    <i className="wire" />
    <Breaker />
    <i className="wire wire-end" />
    <span className="supply-mt">Medie tensiune</span>
    <span className="supply-jt">Joasă tensiune</span>
  </div>
)

/** Four circuits from the bar, one for each service. Side by side on wide screens, stacked on phones. */
export const Circuits: React.FC<{ items: Service[] }> = ({ items }) => (
  <ul className="circuits">
    {items.map((s) => (
      <li key={s.href}>
        <Link href={s.href}>
          <span aria-hidden="true" className="feeder">
            <i className="wire" />
            <span className="feeder-v">
              <Breaker />
            </span>
            <span className="feeder-h">
              <Breaker side />
            </span>
            <i className="wire" />
          </span>
          <Sym name={s.symbol} />
          <span className="circuit-text">
            <strong>{joined(s.name)}</strong>
            <span>{joined(s.text)}</span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
)
